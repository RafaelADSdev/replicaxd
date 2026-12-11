import { openSync, readFileSync, readSync, closeSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const MANIFEST_PATH = join(ROOT, 'books', 'manifest.json');
const BUCKET = process.env.SUPABASE_BOOKS_BUCKET || 'litoral-books';
const CHUNK_SIZE = 5 * 1024 * 1024; // 5 MB chunks for TUS resumable upload

function getCreds() {
  const urlFile = process.env.SUPABASE_URL_FILE;
  const keyFile = process.env.SUPABASE_KEY_FILE;
  const supabaseUrl = (urlFile ? readFileSync(urlFile, 'utf8') : process.env.SUPABASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  const serviceKey = (
    keyFile ? readFileSync(keyFile, 'utf8') : process.env.SUPABASE_SERVICE_ROLE_KEY || ''
  ).trim();

  if (!supabaseUrl || !serviceKey) {
    throw new Error('Missing SUPABASE_URL(_FILE) or SUPABASE_SERVICE_ROLE_KEY / SUPABASE_KEY_FILE');
  }
  return { supabaseUrl, serviceKey };
}

async function ensureBucket(supabaseUrl, serviceKey) {
  const headers = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    'Content-Type': 'application/json',
  };
  const check = await fetch(`${supabaseUrl}/storage/v1/bucket/${BUCKET}`, { headers });
  if (check.ok) {
    await fetch(`${supabaseUrl}/storage/v1/bucket/${BUCKET}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        public: true,
        file_size_limit: 262144000,
        allowed_mime_types: ['application/pdf'],
      }),
    });
    return;
  }
  const create = await fetch(`${supabaseUrl}/storage/v1/bucket`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      id: BUCKET,
      name: BUCKET,
      public: true,
      file_size_limit: 262144000,
      allowed_mime_types: ['application/pdf'],
    }),
  });
  if (!create.ok) {
    const body = await create.text();
    throw new Error(`Failed to create bucket ${BUCKET}: ${create.status} ${body}`);
  }
}

async function uploadTus(supabaseUrl, serviceKey, objectName, diskPath, size) {
  const metadata = [
    `bucketName ${Buffer.from(BUCKET).toString('base64')}`,
    `objectName ${Buffer.from(objectName).toString('base64')}`,
    `contentType ${Buffer.from('application/pdf').toString('base64')}`,
    `cacheControl ${Buffer.from('3600').toString('base64')}`,
  ].join(',');

  const createResp = await fetch(`${supabaseUrl}/storage/v1/upload/resumable`, {
    method: 'POST',
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      'Tus-Resumable': '1.0.0',
      'Upload-Length': String(size),
      'Upload-Metadata': metadata,
      'x-upsert': 'true',
    },
  });

  if (!createResp.ok) {
    const body = await createResp.text();
    throw new Error(`TUS init failed (${createResp.status}): ${body}`);
  }

  let uploadUrl = createResp.headers.get('location');
  if (!uploadUrl) {
    throw new Error('TUS response missing Location header');
  }
  if (uploadUrl.startsWith('/')) {
    uploadUrl = `${supabaseUrl}${uploadUrl}`;
  }

  const fh = openSync(diskPath, 'r');
  try {
    let offset = 0;
    const buf = Buffer.allocUnsafe(Math.min(CHUNK_SIZE, size));
    while (offset < size) {
      const toRead = Math.min(CHUNK_SIZE, size - offset);
      const bytesRead = readSync(fh, buf, 0, toRead, offset);
      if (bytesRead <= 0) break;
      const slice = buf.subarray(0, bytesRead);

      const patchResp = await fetch(uploadUrl, {
        method: 'PATCH',
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          'Tus-Resumable': '1.0.0',
          'Upload-Offset': String(offset),
          'Content-Type': 'application/offset+octet-stream',
        },
        body: slice,
      });

      if (!patchResp.ok) {
        const body = await patchResp.text();
        throw new Error(`TUS PATCH failed at ${offset} (${patchResp.status}): ${body}`);
      }
      offset += bytesRead;
    }
  } finally {
    closeSync(fh);
  }
}

async function uploadDirect(supabaseUrl, serviceKey, objectName, diskPath) {
  const data = readFileSync(diskPath);
  const resp = await fetch(`${supabaseUrl}/storage/v1/object/${BUCKET}/${objectName}`, {
    method: 'POST',
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      'Content-Type': 'application/pdf',
      'x-upsert': 'true',
    },
    body: data,
  });
  if (!resp.ok) {
    const body = await resp.text();
    throw new Error(`Direct upload failed (${resp.status}): ${body}`);
  }
}

async function main() {
  const { supabaseUrl, serviceKey } = getCreds();
  await ensureBucket(supabaseUrl, serviceKey);

  const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
  let uploaded = 0;

  for (let i = 0; i < manifest.books.length; i++) {
    const b = manifest.books[i];
    if (b.status !== 'downloaded' || !b.localPath) continue;

    const objectName = b.localPath.replace(/^books\//, '');
    const diskPath = join(ROOT, ...b.localPath.split('/'));
    const size = statSync(diskPath).size;
    const publicUrl = `${supabaseUrl}/storage/v1/object/public/${BUCKET}/${objectName}`;

    // Skip if already verified at matching publicUrl
    if (b.publicUrl === publicUrl) {
      const head = await fetch(publicUrl, { method: 'HEAD' }).catch(() => null);
      if (head && head.ok && Number(head.headers.get('content-length')) === size) {
        console.log(`[${i + 1}/${manifest.books.length}] ${b.slug}: already uploaded`);
        uploaded++;
        continue;
      }
    }

    if (size > 20 * 1024 * 1024) {
      await uploadTus(supabaseUrl, serviceKey, objectName, diskPath, size);
    } else {
      await uploadDirect(supabaseUrl, serviceKey, objectName, diskPath);
    }

    b.publicUrl = publicUrl;
    uploaded++;
    console.log(
      `[${i + 1}/${manifest.books.length}] ${b.slug}: uploaded (${(size / 1048576).toFixed(2)} MB)`,
    );
    writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  }

  manifest.supabaseBucket = BUCKET;
  manifest.uploadedCount = uploaded;
  writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(JSON.stringify({ bucket: BUCKET, uploaded }, null, 2));
}

main();
