import { createHash } from 'node:crypto';
import {
  closeSync,
  createWriteStream,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  readSync,
  renameSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { basename, extname, join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const ROOT = process.cwd();
const PRODUTOS_PATH = join(ROOT, 'lib', 'litoral', 'produtos.json');
const BOOKS_DIR = join(ROOT, 'books');
const CONCURRENCY = 4;

function decodeLatin1Utf8(str) {
  try {
    const fixed = Buffer.from(str, 'latin1').toString('utf8');
    return fixed.includes('\uFFFD') ? str : fixed;
  } catch {
    return str;
  }
}

function toKebabFilename(filename) {
  const clean = decodeLatin1Utf8(filename);
  const ext = extname(clean).toLowerCase() || '.pdf';
  const stem = basename(clean, extname(clean))
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return `${stem || 'book'}${ext}`;
}

async function listFolder(folderId, depth = 0) {
  const r = await fetch(`https://drive.google.com/embeddedfolderview?id=${folderId}`);
  if (!r.ok) return [];
  const html = await r.text();
  const re = /id="entry-([^"]+)"[\s\S]*?href="([^"]+)"[\s\S]*?<div class="flip-entry-title">([^<]+)<\/div>/g;
  const out = [];
  let m;
  while ((m = re.exec(html)) !== null) {
    const isFolder = m[2].includes('/folders/');
    const title = m[3].trim();
    if (!isFolder && /book/i.test(title) && /\.pdf$/i.test(title)) {
      out.push({ id: m[1], title });
    } else if (isFolder && depth < 2 && /book/i.test(title)) {
      const nested = await listFolder(m[1], depth + 1);
      out.push(...nested);
    }
  }
  return out;
}

async function collectTargets() {
  const produtos = JSON.parse(readFileSync(PRODUTOS_PATH, 'utf8'));
  const targets = [];

  for (const p of produtos) {
    for (const link of p.links || []) {
      const kind = link[0];
      const id = link.slice(2);
      if (kind === 'f') {
        targets.push({
          slug: p.slug,
          name: p.n,
          sourceLink: link,
          sourceUrl: `https://drive.google.com/file/d/${id}/view`,
          fileId: id,
          hintTitle: null,
        });
      } else if (kind === 'd') {
        const folderFiles = await listFolder(id);
        for (const f of folderFiles) {
          targets.push({
            slug: p.slug,
            name: p.n,
            sourceLink: link,
            sourceUrl: `https://drive.google.com/drive/folders/${id}`,
            fileId: f.id,
            hintTitle: f.title,
          });
        }
      }
    }
  }
  return targets;
}

function parseFilenameFromHeaders(headers, fallbackName) {
  const disp = headers.get('content-disposition') || '';
  const match = /filename\*=UTF-8''([^;]+)|filename="([^"]+)"/i.exec(disp);
  if (match) {
    return decodeURIComponent(match[1] || match[2]);
  }
  return fallbackName;
}

async function downloadOne(target) {
  const url = `https://drive.usercontent.google.com/download?id=${target.fileId}&export=download&confirm=t`;
  const resp = await fetch(url, { redirect: 'follow' });
  const contentType = resp.headers.get('content-type') || '';

  if (!resp.ok) {
    return {
      ...target,
      status: 'error',
      httpStatus: resp.status,
      reason: resp.status === 404 ? 'Arquivo não encontrado no Google Drive (404)' : `HTTP ${resp.status}`,
    };
  }

  if (contentType.includes('text/html')) {
    const html = await resp.text();
    const restricted = /Sign-in|accounts\.google\.com|Acesso negado/i.test(html);
    return {
      ...target,
      status: 'restricted',
      httpStatus: resp.status,
      reason: restricted
        ? 'Acesso restrito no Google Drive (exige permissão/login autorizado)'
        : 'Resposta HTML inesperada do Google Drive',
    };
  }

  const originalName = parseFilenameFromHeaders(resp.headers, target.hintTitle || `${target.slug}.pdf`);
  const cleanName = toKebabFilename(originalName);
  const slugDir = join(BOOKS_DIR, target.slug);
  mkdirSync(slugDir, { recursive: true });

  let destPath = join(slugDir, cleanName);
  let finalName = cleanName;
  if (existsSync(destPath)) {
    const ext = extname(cleanName);
    const stem = basename(cleanName, ext);
    finalName = `${stem}-${target.fileId.slice(0, 6).toLowerCase()}${ext}`;
    destPath = join(slugDir, finalName);
  }

  const tmpPath = `${destPath}.part`;
  const hash = createHash('sha1');
  let bytes = 0;

  if (!resp.body) {
    throw new Error(`Empty response body for ${target.slug}`);
  }

  const nodeStream = Readable.fromWeb(resp.body);
  nodeStream.on('data', (chunk) => {
    bytes += chunk.length;
    hash.update(chunk);
  });

  await pipeline(nodeStream, createWriteStream(tmpPath));
  renameSync(tmpPath, destPath);

  const sha1 = hash.digest('hex');
  const headBuf = Buffer.alloc(5);
  const fh = openSync(destPath, 'r');
  try {
    readSync(fh, headBuf, 0, 5, 0);
  } finally {
    closeSync(fh);
  }
  const fd = headBuf.toString('utf8');
  const isPdf = fd === '%PDF-';
  if (finalName.endsWith('.pdf') && !isPdf) {
    unlinkSync(destPath);
    return {
      ...target,
      status: 'error',
      httpStatus: resp.status,
      reason: `Arquivo baixado não possui cabeçalho PDF válido (${fd})`,
    };
  }

  return {
    ...target,
    status: 'downloaded',
    originalName: decodeLatin1Utf8(originalName),
    file: `${target.slug}/${finalName}`,
    bytes,
    sha1,
  };
}

async function runPool(items, worker, limit) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      const item = items[idx];
      try {
        results[idx] = await worker(item);
        const r = results[idx];
        console.log(
          `[${idx + 1}/${items.length}] ${r.slug}: ${r.status}${r.bytes ? ` (${(r.bytes / 1048576).toFixed(2)} MB -> ${r.file})` : ` (${r.reason})`}`,
        );
      } catch (err) {
        results[idx] = {
          ...item,
          status: 'error',
          reason: err instanceof Error ? err.message : String(err),
        };
        console.log(`[${idx + 1}/${items.length}] ${item.slug}: error (${results[idx].reason})`);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => next()));
  return results;
}

async function main() {
  mkdirSync(BOOKS_DIR, { recursive: true });
  const targets = await collectTargets();
  console.log(`Found ${targets.length} book targets across portfolio.`);

  const results = await runPool(targets, downloadOne, CONCURRENCY);

  const seenHashes = new Map();
  let deduplicated = 0;
  for (const r of results) {
    if (r.status !== 'downloaded') continue;
    if (seenHashes.has(r.sha1)) {
      const canonical = seenHashes.get(r.sha1);
      const dupPath = join(BOOKS_DIR, ...r.file.split('/'));
      if (existsSync(dupPath) && r.file !== canonical) {
        unlinkSync(dupPath);
        r.file = canonical;
        r.deduplicatedFrom = canonical;
        deduplicated++;
      }
    } else {
      seenHashes.set(r.sha1, r.file);
    }
  }

  const downloaded = results.filter((r) => r.status === 'downloaded');
  const unavailable = results.filter((r) => r.status !== 'downloaded');
  const totalBytes = downloaded.reduce((sum, r) => sum + (r.deduplicatedFrom ? 0 : statSync(join(BOOKS_DIR, ...r.file.split('/'))).size), 0);

  const manifest = {
    generatedAt: new Date().toISOString(),
    totalTargets: results.length,
    downloadedCount: downloaded.length,
    unavailableCount: unavailable.length,
    deduplicatedCount: deduplicated,
    totalMB: Number((totalBytes / 1048576).toFixed(2)),
    books: results.map((r) => ({
      slug: r.slug,
      name: r.name,
      status: r.status,
      sourceUrl: r.sourceUrl,
      fileId: r.fileId,
      originalName: r.originalName || r.hintTitle || null,
      localPath: r.file ? `books/${r.file}` : null,
      bytes: r.bytes || 0,
      sha1: r.sha1 || null,
      reason: r.reason || null,
    })),
  };

  writeFileSync(join(BOOKS_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  const mdLines = [
    '# Books dos Empreendimentos',
    '',
    `- **Baixados com sucesso**: ${downloaded.length} de ${results.length} (${manifest.totalMB} MB)`,
    `- **Indisponíveis na origem**: ${unavailable.length}`,
    '',
    '## Catálogo de arquivos',
    '',
    '| Empreendimento | Arquivo local | Tamanho | Origem |',
    '|---|---|---:|---|',
    ...manifest.books.map((b) =>
      b.localPath
        ? `| ${b.name} | \`${b.localPath}\` | ${(b.bytes / 1048576).toFixed(2)} MB | [Drive](${b.sourceUrl}) |`
        : `| ${b.name} | Indisponível (${b.reason}) | — | [Drive](${b.sourceUrl}) |`,
    ),
    '',
  ];
  writeFileSync(join(BOOKS_DIR, 'README.md'), mdLines.join('\n'), 'utf8');

  console.log(
    JSON.stringify(
      {
        totalTargets: manifest.totalTargets,
        downloadedCount: manifest.downloadedCount,
        unavailableCount: manifest.unavailableCount,
        totalMB: manifest.totalMB,
      },
      null,
      2,
    ),
  );
}

main();
