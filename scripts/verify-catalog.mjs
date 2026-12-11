import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const PRODUTOS_PATH = join(ROOT, 'lib', 'litoral', 'produtos.json');

function resolvePublicPath(webPath) {
  return join(ROOT, 'public', ...webPath.replace(/^\//, '').split('/'));
}

function checkFile(webPath, missing) {
  const full = resolvePublicPath(webPath);
  if (!existsSync(full)) {
    missing.push({ webPath, reason: 'missing' });
    return;
  }
  const size = statSync(full).size;
  if (size <= 0) {
    missing.push({ webPath, reason: 'empty' });
  }
}

function main() {
  const raw = JSON.parse(readFileSync(PRODUTOS_PATH, 'utf8'));
  const visible = raw.filter((item) => !item.hidden);
  const hidden = raw.filter((item) => item.hidden);

  const missing = [];
  const checkedPaths = new Set();
  const verifyOnce = (webPath) => {
    if (checkedPaths.has(webPath)) return;
    checkedPaths.add(webPath);
    checkFile(webPath, missing);
  };

  verifyOnce('/favicon.png');
  for (const brandFile of [
    '/brand/logo-light.png',
    '/brand/logo-dark.png',
    '/brand/nogueira-light.png',
    '/brand/axis-logo-branca.svg',
    '/brand/axis-mark.png',
  ]) {
    verifyOnce(brandFile);
  }

  let bookCount = 0;
  let invalidLinks = 0;
  let photosCount = 0;
  let plantasCount = 0;
  let mapasCount = 0;
  let videosCount = 0;

  for (const item of raw) {
    for (const p of item.photos || []) {
      photosCount++;
      verifyOnce(p.f.startsWith('/') ? p.f : `/litoral/assets/${item.slug}/${p.f}`);
    }
    for (const p of item.plantas || []) {
      plantasCount++;
      verifyOnce(p.f.startsWith('/') ? p.f : `/litoral/assets/${item.slug}/${p.f}`);
    }
    for (const m of item.mapas || []) {
      mapasCount++;
      verifyOnce(m.f.startsWith('/') ? m.f : `/litoral/assets/${item.slug}/${m.f}`);
    }
    for (const v of item.videos || []) {
      videosCount++;
      verifyOnce(`/litoral/videos/${v.f}`);
      if (v.poster) {
        verifyOnce(v.poster.startsWith('/') ? v.poster : `/litoral/videos/${v.poster}`);
      }
    }
    for (const link of item.links || []) {
      if (/^[fd]:[\w-]+$/.test(link)) {
        bookCount++;
      } else {
        invalidLinks++;
      }
    }
  }

  const summary = {
    totalRecords: raw.length,
    visibleCount: visible.length,
    hiddenCount: hidden.length,
    uniqueCheckedFiles: checkedPaths.size,
    photosCount,
    plantasCount,
    mapasCount,
    videosCount,
    bookCount,
    invalidLinks,
    missingCount: missing.length,
    missing,
  };

  console.log(JSON.stringify(summary, null, 2));

  if (missing.length > 0 || invalidLinks > 0 || visible.length !== 57) {
    process.exitCode = 1;
  }
}

main();
