export type PoloCode = 'TC' | 'MA' | 'CU' | 'PG' | 'OP' | 'AL' | 'RE';

export type FaseCategory = 'Lançamento' | 'Pronto' | 'Em obra';

export interface ProdutoMediaItem {
  f: string;
  t?: string;
}

export interface ProdutoVideo {
  f: string;
  poster?: string;
  t: string;
  w: number;
  h: number;
}

export interface ProdutoTag {
  t: string;
  d: string;
}

export interface ProdutoLotes {
  total: number;
  faixas: [string, number][];
}

export interface ProdutoCadastro {
  docs: string[];
  email: string;
}

export interface ProdutoRef {
  rotulo?: string;
  texto: string;
  fonte?: string;
}

export interface ProdutoFacts {
  resumo?: string;
  diferenciais?: string[];
  entrega?: string;
  ref?: ProdutoRef | null;
  numeros?: [string, string][];
  lotes?: ProdutoLotes;
  coordenacao?: string;
  aviso?: string;
  cadastro?: ProdutoCadastro;
  unidades?: string;
  ordem?: string[];
  alertas?: string[];
}

export interface RawProduto {
  slug: string;
  destaque?: boolean;
  cadastro?: boolean;
  hidden?: boolean;
  axis?: boolean;
  c: string;
  n: string;
  p: PoloCode;
  loc: string;
  fase: string;
  mar: string;
  tip: string;
  perfil?: string;
  obs?: string;
  links?: string[];
  status?: string;
  photos?: ProdutoMediaItem[];
  mapas?: ProdutoMediaItem[];
  plantas?: ProdutoMediaItem[];
  videos?: ProdutoVideo[];
  tags?: ProdutoTag[];
  quartos?: number[];
  precos?: Record<string, number>;
  facts?: ProdutoFacts | null;
}

export interface ProdutoMapa {
  src: string;
  t: string;
}

export interface ProdutoPreparedVideo extends ProdutoVideo {
  src: string;
  poster: string;
}

export interface Produto {
  slug: string;
  destaque: boolean;
  cadastro: boolean;
  axis: boolean;
  c: string;
  n: string;
  p: PoloCode;
  loc: string;
  fase: string;
  fc: FaseCategory;
  fl: string;
  mar: string;
  tip: string;
  perfil: string;
  obs: string;
  photos: string[];
  caps: string[];
  plantas: string[];
  mapas: ProdutoMapa[];
  videos: ProdutoPreparedVideo[];
  tags: ProdutoTag[];
  quartos: number[];
  precos: Record<string, number>;
  urls: string[];
  facts: ProdutoFacts | null;
  busca: string;
}

export interface FilterState {
  q: string;
  reg: string;
  fase: string;
  qts: string;
  val: string;
  mar: boolean;
  axis: boolean;
}
