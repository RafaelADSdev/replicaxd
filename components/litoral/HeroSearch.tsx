'use client';

import { PHASE_OPTIONS, VALUE_RANGES } from '@/lib/litoral/filters';
import type { FilterState, PoloCode } from '@/lib/litoral/types';

interface HeroSearchProps {
  heroPhoto: string | null;
  filters: FilterState;
  regionOptions: Array<{ code: PoloCode; label: string; count: number }>;
  bedroomOptions: Array<{ value: string; label: string }>;
  onFilterChange: (patch: Partial<FilterState>) => void;
  onSearchSubmit: () => void;
}

export function HeroSearch({
  heroPhoto,
  filters,
  regionOptions,
  bedroomOptions,
  onFilterChange,
  onSearchSubmit,
}: HeroSearchProps) {
  return (
    <section className="hero">
      {heroPhoto ? <img className="bg" id="hbg" src={heroPhoto} alt="" /> : null}
      <div className="wrap">
        <span className="eyebrow">Litoral de Pernambuco e Alagoas</span>
        <h1>Portfólio Litoral</h1>
        <form
          className="fb"
          id="fb"
          role="search"
          aria-label="Buscar empreendimentos"
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit();
          }}
        >
          <div className="f q">
            <label htmlFor="q">Buscar</label>
            <input
              id="q"
              type="search"
              placeholder="Nome, construtora ou praia"
              autoComplete="off"
              value={filters.q}
              onChange={(e) => onFilterChange({ q: e.target.value })}
            />
          </div>
          <div className="f">
            <label htmlFor="reg">Região</label>
            <select
              id="reg"
              value={filters.reg}
              onChange={(e) => onFilterChange({ reg: e.target.value })}
            >
              <option value="ALL">Todas as regiões</option>
              {regionOptions.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="f">
            <label htmlFor="fase">Fase</label>
            <select
              id="fase"
              value={filters.fase}
              onChange={(e) => onFilterChange({ fase: e.target.value })}
            >
              <option value="ALL">Todas</option>
              {PHASE_OPTIONS.map((phase) => (
                <option key={phase} value={phase}>
                  {phase}
                </option>
              ))}
            </select>
          </div>
          <div className="f qt">
            <label htmlFor="qts">Quartos</label>
            <select
              id="qts"
              value={filters.qts}
              onChange={(e) => onFilterChange({ qts: e.target.value })}
            >
              <option value="ALL">Qualquer</option>
              {bedroomOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="f">
            <label htmlFor="val">Valor</label>
            <select
              id="val"
              value={filters.val}
              onChange={(e) => onFilterChange({ val: e.target.value })}
            >
              <option value="ALL">Qualquer</option>
              {VALUE_RANGES.map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <label className="f chk">
            <input
              type="checkbox"
              id="mar"
              checked={filters.mar}
              onChange={(e) => onFilterChange({ mar: e.target.checked })}
            />{' '}
            Beira-mar
          </label>
          <label className="f chk">
            <input
              type="checkbox"
              id="axisf"
              checked={filters.axis}
              onChange={(e) => onFilterChange({ axis: e.target.checked })}
            />{' '}
            Axis
          </label>
        </form>
      </div>
    </section>
  );
}
