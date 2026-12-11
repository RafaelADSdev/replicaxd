import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, extname, join } from 'node:path';

const ROOT = process.cwd();
const MIRROR_DIR = join(tmpdir(), 'hubon-mirror');
const ASSET_EXT = new Set(['.png', '.jpg', '.jpeg', '.svg', '.webp', '.gif', '.ico', '.avif', '.pdf']);

function decodeDataUrl(dataUrl) {
  const match = /^data:([^;,]*)(;charset=[^;,]+)?(;base64)?,(.*)$/s.exec(dataUrl.trim());
  if (!match) {
    throw new Error(`Invalid data URL header: ${dataUrl.slice(0, 60)}`);
  }
  const isBase64 = Boolean(match[3]);
  const payload = match[4];
  if (isBase64) {
    return Buffer.from(payload, 'base64');
  }
  return Buffer.from(decodeURIComponent(payload), 'utf8');
}

function toKebabFilename(filename) {
  const ext = extname(filename).toLowerCase();
  const stem = basename(filename, extname(filename))
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return `${stem || 'asset'}${ext}`;
}

function sha1(buffer) {
  return createHash('sha1').update(buffer).digest('hex');
}

function ensureDir(filePath) {
  mkdirSync(dirname(filePath), { recursive: true });
}

function main() {
  if (!existsSync(MIRROR_DIR)) {
    throw new Error(`Mirror staging directory not found: ${MIRROR_DIR}`);
  }

  const faviconRaw = readFileSync(join(MIRROR_DIR, 'favicon.txt'), 'utf8');
  const faviconBuf = decodeDataUrl(faviconRaw);
  const faviconPath = join(ROOT, 'public', 'favicon.png');
  ensureDir(faviconPath);
  writeFileSync(faviconPath, faviconBuf);

  const produtos = JSON.parse(readFileSync(join(MIRROR_DIR, 'produtos.json'), 'utf8'));
  const manifest = JSON.parse(readFileSync(join(MIRROR_DIR, 'manifest.json'), 'utf8'));

  const hashToWebPath = new Map();
  hashToWebPath.set(sha1(faviconBuf), '/favicon.png');

  const urlToResolved = new Map();
  let deduplicatedCount = 0;
  let renamedCount = 0;

  for (const entry of manifest) {
    const b64Path = join(MIRROR_DIR, 'files', `${entry.index}.b64`);
    if (!existsSync(b64Path)) {
      throw new Error(`Missing staged asset #${entry.index}: ${entry.url}`);
    }
    const buf = decodeDataUrl(readFileSync(b64Path, 'utf8'));
    const cleanName = toKebabFilename(entry.file);
    if (cleanName !== entry.file) {
      renamedCount++;
    }

    let webPath;
    let diskPath;
    if (entry.targetType === 'brand') {
      webPath = `/brand/${cleanName}`;
      diskPath = join(ROOT, 'public', 'brand', cleanName);
    } else if (entry.targetType === 'video') {
      webPath = `/litoral/videos/${cleanName}`;
      diskPath = join(ROOT, 'public', 'litoral', 'videos', cleanName);
    } else {
      webPath = `/litoral/assets/${entry.slug}/${cleanName}`;
      diskPath = join(ROOT, 'public', 'litoral', 'assets', entry.slug, cleanName);
    }

    const ext = extname(cleanName).toLowerCase();
    const isAuditedAsset = ASSET_EXT.has(ext);
    const digest = isAuditedAsset ? sha1(buf) : null;

    if (digest && hashToWebPath.has(digest) && entry.targetType !== 'brand') {
      const existingWebPath = hashToWebPath.get(digest);
      urlToResolved.set(entry.url, { webPath: existingWebPath, cleanName: existingWebPath });
      deduplicatedCount++;
      continue;
    }

    ensureDir(diskPath);
    writeFileSync(diskPath, buf);
    if (digest && !hashToWebPath.has(digest)) {
      hashToWebPath.set(digest, webPath);
    }
    urlToResolved.set(entry.url, {
      webPath,
      cleanName: entry.targetType === 'asset' ? (cleanName === entry.file ? entry.file : cleanName) : cleanName,
    });
  }

  for (const item of produtos) {
    for (const p of item.photos || []) {
      const resolved = urlToResolved.get(`/litoral/assets/${item.slug}/${p.f}`);
      if (resolved) p.f = resolved.webPath.startsWith(`/litoral/assets/${item.slug}/`) ? basename(resolved.webPath) : resolved.webPath;
    }
    for (const p of item.plantas || []) {
      const resolved = urlToResolved.get(`/litoral/assets/${item.slug}/${p.f}`);
      if (resolved) p.f = resolved.webPath.startsWith(`/litoral/assets/${item.slug}/`) ? basename(resolved.webPath) : resolved.webPath;
    }
    for (const m of item.mapas || []) {
      const resolved = urlToResolved.get(`/litoral/assets/${item.slug}/${m.f}`);
      if (resolved) m.f = resolved.webPath.startsWith(`/litoral/assets/${item.slug}/`) ? basename(resolved.webPath) : resolved.webPath;
    }
    for (const v of item.videos || []) {
      const resolvedVideo = urlToResolved.get(`/litoral/videos/${v.f}`);
      if (resolvedVideo) v.f = basename(resolvedVideo.webPath);
      if (v.poster) {
        const resolvedPoster = urlToResolved.get(`/litoral/videos/${v.poster}`);
        if (resolvedPoster) {
          v.poster = resolvedPoster.webPath.startsWith('/litoral/videos/') ? basename(resolvedPoster.webPath) : resolvedPoster.webPath;
        }
      }
    }
  }

  const outJsonPath = join(ROOT, 'lib', 'litoral', 'produtos.json');
  ensureDir(outJsonPath);
  writeFileSync(outJsonPath, JSON.stringify(produtos, null, 2) + '\n', 'utf8');

  if (process.argv.includes('--cleanup')) {
    rmSync(MIRROR_DIR, { recursive: true, force: true });
  }

  console.log(
    JSON.stringify(
      {
        produtosCount: produtos.length,
        manifestCount: manifest.length,
        deduplicatedCount,
        renamedCount,
        outJsonPath,
      },
      null,
      2,
    ),
  );
}

main();
