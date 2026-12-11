import { POLOS, norm } from '@/lib/litoral/catalog';
import type { FilterState, PoloCode, Produto } from '@/lib/litoral/types';

export const PER_PAGE = 12;

export const DEFAULT_FILTERS: FilterState = {
  q: '',
  reg: 'ALL',
  fase: 'ALL',
  qts: 'ALL',
  val: 'ALL',
  mar: false,
  axis: false,
};

export const VALUE_RANGES: Array<[string, string]> = [
  ['0-300000', '0 a 300 mil'],
  ['300000-700000', '300 a 700 mil'],
  ['700000-1000000', '700 mil a 1 mi'],
  ['1000000-1500000', '1 a 1,5 mi'],
  ['1500000-2500000', '1,5 a 2,5 mi'],
];

export const PHASE_OPTIONS: string[] = ['Lançamento', 'Em obra', 'Pronto'];

const BEDROOM_LABELS: Array<[string, string]> = [
  ['0', 'Studio'],
  ['1', '1 quarto'],
  ['2', '2 quartos'],
  ['3', '3 quartos'],
  ['4', '4 ou mais'],
];

export function temFiltro(f: FilterState): boolean {
  return Boolean(
    f.q.trim() ||
      f.reg !== 'ALL' ||
      f.fase !== 'ALL' ||
      f.qts !== 'ALL' ||
      f.val !== 'ALL' ||
      f.mar ||
      f.axis,
  );
}

function temQuartos(i: Produto, v: string): boolean {
  return i.quartos.some((n) => (v === '4' ? n >= 4 : n === +v));
}

function naFaixa(i: Produto, qts: string, faixa: string): boolean {
  const [de, ate] = faixa.split('-').map(Number);
  return Object.entries(i.precos).some(
    ([k, v]) => (qts === 'ALL' || (qts === '4' ? +k >= 4 : k === qts)) && v > de && v <= ate,
  );
}

export function filterProdutos(imoveis: Produto[], f: FilterState): Produto[] {
  const active = temFiltro(f);
  const query = norm(f.q.trim());
  const words = query ? query.split(/\s+/) : [];

  return imoveis.filter(
    (i) =>
      !(i.destaque && !active) &&
      (!words.length || words.every((w) => i.busca.includes(w))) &&
      (f.reg === 'ALL' || i.p === f.reg) &&
      (f.fase === 'ALL' || i.fc === f.fase) &&
      (f.qts === 'ALL' || temQuartos(i, f.qts)) &&
      (f.val === 'ALL' || naFaixa(i, f.qts, f.val)) &&
      (!f.mar || /^beira-mar/i.test(i.mar)) &&
      (!f.axis || i.axis),
  );
}

export function getRegionOptions(imoveis: Produto[]): Array<{ code: PoloCode; label: string; count: number }> {
  const cnt: Partial<Record<PoloCode, number>> = {};
  for (const i of imoveis) {
    cnt[i.p] = (cnt[i.p] || 0) + 1;
  }
  return (Object.keys(POLOS) as PoloCode[])
    .filter((k) => cnt[k])
    .sort((a, b) => (cnt[b] || 0) - (cnt[a] || 0))
    .map((k) => ({
      code: k,
      label: `${POLOS[k]} (${cnt[k]})`,
      count: cnt[k] || 0,
    }));
}

export function getBedroomOptions(imoveis: Produto[]): Array<{ value: string; label: string }> {
  return BEDROOM_LABELS.map(([value, title]) => {
    const count = imoveis.filter((i) => temQuartos(i, value)).length;
    return { value, label: `${title} (${count})` };
  });
}
