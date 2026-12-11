import { createReadStream, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { NextResponse } from 'next/server';
import booksManifest from '@/books/manifest.json';

interface BookManifestEntry {
  status: string;
  localPath: string | null;
  originalName: string | null;
  sourceUrl: string;
  publicUrl?: string | null;
}

const allowedBooks = new Map<string, BookManifestEntry>(
  (booksManifest.books as BookManifestEntry[])
    .filter((entry) => entry.status === 'downloaded' && entry.localPath)
    .map((entry) => [entry.localPath!, entry]),
);

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string; file: string }> },
) {
  const { slug, file } = await context.params;
  const relPath = `books/${slug}/${file}`;
  const entry = allowedBooks.get(relPath);

  if (!entry) {
    return NextResponse.json({ error: 'Book não encontrado' }, { status: 404 });
  }

  const diskPath = join(/* turbopackIgnore: true */ process.cwd(), 'books', slug, file);
  if (!existsSync(diskPath)) {
    const fallbackUrl = entry.publicUrl || entry.sourceUrl;
    if (fallbackUrl) {
      return NextResponse.redirect(fallbackUrl, 302);
    }
    return NextResponse.json({ error: 'Arquivo ausente no disco' }, { status: 404 });
  }

  const size = statSync(diskPath).size;
  const webStream = Readable.toWeb(createReadStream(diskPath)) as ReadableStream<Uint8Array>;
  const displayName = (entry.originalName || file).replace(/["\r\n]/g, '');

  return new NextResponse(webStream, {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Length': String(size),
      'Content-Disposition': `inline; filename="${file}"; filename*=UTF-8''${encodeURIComponent(displayName)}`,
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
