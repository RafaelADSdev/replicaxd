import booksManifest from '@/books/manifest.json';
import rawProdutos from '@/lib/litoral/produtos.json';
import type { FaseCategory, PoloCode, Produto, RawProduto } from '@/lib/litoral/types';

const WA = '5581995285249';
const WA_DEFAULT_MSG =
  'Olá! Vim pelo Portfólio Litoral da Jairo Rocha Imóveis e preciso de informações sobre um empreendimento.';
export const BRAND_DIR = '/brand/';
export const BRAND_NAME = 'Jairo Rocha Imóveis';
export const BRAND_CRECI = 'CRECI 7883-J';
export const BRAND_LOGO = '/brand/jairo-rocha-logo.webp';
export const BRAND_TAGLINE = 'Há 40 anos, conectando pessoas a novos começos.';
export const BRAND_ADDRESS = 'Rua Gen. Édson Amâncio Ramalho, 49 · Boa Viagem, Recife - PE';
export const BRAND_PHONE_DISPLAY = '(81) 99528-5249';
export const BRAND_PHONE_FIXED = '(81) 2122-9393';
export const BRAND_SOCIAL = {
  instagram: 'https://www.instagram.com/jairorochaimoveis',
  youtube: 'https://www.youtube.com/@jairorochaimoveis.',
  facebook: 'https://www.facebook.com/jairorochaimoveis',
  maps: 'https://maps.app.goo.gl/3N1ASg6tJT7F1Wnd8',
};
const VIDEO_DIR = '/litoral/videos/';

export const POLOS: Record<PoloCode, string> = {
  TC: 'Tamandaré / Carneiros',
  MA: 'Muro Alto',
  CU: 'Cupe',
  PG: 'Porto de Galinhas',
  OP: 'Outras praias de PE',
  AL: 'Alagoas',
  RE: 'Recife',
};

export function norm(s: string | undefined | null): string {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function faseCat(f: string): FaseCategory {
  if (/lan[çc]/i.test(f)) return 'Lançamento';
  if (/pronto/i.test(f)) return 'Pronto';
  return 'Em obra';
}

interface BookManifestRow {
  slug: string;
  fileId: string;
  status: string;
  localPath: string | null;
  publicUrl?: string | null;
}

const isVercel = Boolean(process.env.VERCEL);

const localBookByKey = new Map<string, { local: string; publicUrl?: string | null }>(
  (booksManifest.books as BookManifestRow[])
    .filter((b) => b.status === 'downloaded' && b.localPath)
    .map((b) => [`${b.slug}:${b.fileId}`, { local: `/api/${b.localPath!}`, publicUrl: b.publicUrl }]),
);

function resolveBookUrl(slug: string, link: string): string {
  if (!/^[fd]:[\w-]+$/.test(link)) return '';
  if (link.startsWith('f:')) {
    const hit = localBookByKey.get(`${slug}:${link.slice(2)}`);
    if (hit) return isVercel && hit.publicUrl ? hit.publicUrl : hit.local;
  }
  if (link.startsWith('d:')) {
    const folderLocal = (booksManifest.books as BookManifestRow[]).find(
      (b) => b.slug === slug && b.status === 'downloaded' && b.localPath,
    );
    if (folderLocal?.localPath) {
      return isVercel && folderLocal.publicUrl ? folderLocal.publicUrl : `/api/${folderLocal.localPath}`;
    }
  }
  return driveUrl(link);
}

function driveUrl(l: string): string {
  if (!/^[fd]:[\w-]+$/.test(l)) return '';
  return l[0] === 'f'
    ? `https://drive.google.com/file/d/${l.slice(2)}/view`
    : `https://drive.google.com/drive/folders/${l.slice(2)}`;
}

export function refTxt(i: Produto): string {
  return i.facts?.ref?.texto ? i.facts.ref.texto : '';
}

function resolveAssetPath(slug: string, fileRef: string, baseDir?: string): string {
  if (fileRef.startsWith('/')) return fileRef;
  return `${baseDir ?? `/litoral/assets/${slug}/`}${fileRef}`;
}

export function buildWhatsAppUrl(message: string = WA_DEFAULT_MSG): string {
  return `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;
}

function prepareCatalog(raw: RawProduto[]): Produto[] {
  const prepared: Produto[] = raw
    .filter((r) => !r.hidden)
    .map((r) => {
      const fc = faseCat(r.fase);
      const fl = /parcial/i.test(r.fase) ? 'Parcialmente entregue' : fc;
      const photos = (r.photos || []).map((x) => resolveAssetPath(r.slug, x.f));
      const plantas = (r.plantas || []).map((x) => resolveAssetPath(r.slug, x.f));
      const caps = (r.photos || []).map((x) => x.t || '');
      const mapas = (r.mapas || []).map((x) => ({
        src: resolveAssetPath(r.slug, x.f),
        t: x.t || '',
      }));
      const videos = (r.videos || []).map((v) => ({
        ...v,
        src: resolveAssetPath(r.slug, v.f, VIDEO_DIR),
        poster: v.poster ? resolveAssetPath(r.slug, v.poster, VIDEO_DIR) : '',
      }));
      const urls = (r.links || []).map((l) => resolveBookUrl(r.slug, l)).filter(Boolean);
      const busca = norm(
        [r.n, r.c, r.loc, POLOS[r.p], r.tip, ...(r.tags || []).map((x) => x.t)].join(' '),
      );

      return {
        slug: r.slug,
        destaque: !!r.destaque,
        cadastro: !!r.cadastro,
        axis: !!r.axis,
        c: r.c,
        n: r.n,
        p: r.p,
        loc: r.loc,
        fase: r.fase,
        fc,
        fl,
        mar: r.mar,
        tip: r.tip,
        perfil: r.perfil || '',
        obs: r.obs || '',
        photos,
        caps,
        plantas,
        mapas,
        videos,
        tags: r.tags || [],
        quartos: r.quartos || [],
        precos: r.precos || {},
        urls,
        facts: r.facts || null,
        busca,
      };
    });

  prepared.sort(
    (a, b) =>
      Number(b.destaque) - Number(a.destaque) ||
      Number(b.photos.length > 0) - Number(a.photos.length > 0) ||
      a.n.localeCompare(b.n, 'pt-BR'),
  );

  return prepared;
}

export function getCatalog(): Produto[] {
  return prepareCatalog(rawProdutos as RawProduto[]);
}
