'use client';

import { MapPinIcon, SearchIcon } from '@/components/litoral/BrandIcons';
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
    <>
      <section className="home-opening">
        <div className="home-landscape" aria-hidden="true">
          {heroPhoto ? <img id="hbg" src={heroPhoto} alt="" /> : null}
          <div className="home-landscape-shade" />
        </div>
        <div className="container home-opening-layout">
          <div className="home-opening-copy">
            <h1>
              Portfólio para viver ou investir no <em>litoral.</em>
            </h1>
            <p>
              Todos os empreendimentos reunidos com plantas, fotos, vídeos, valores de referência e
              books oficiais das construtoras.
            </p>
            <div className="home-signature-row">
              <span>
                <MapPinIcon width={15} height={15} /> Litoral de Pernambuco e Alagoas
              </span>
              <span>Jairo Rocha Imóveis · 40 anos</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-search-section" aria-label="Filtros do catálogo">
        <div className="container">
          <form
            id="fb"
            className="home-search-surface"
            role="search"
            aria-label="Buscar empreendimentos"
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit();
            }}
          >
            <div className="home-search-top">
              <h2>Encontre por praia, fase ou perfil</h2>
              <div className="home-intents" role="group" aria-label="Filtros rápidos">
                <button
                  id="mar"
                  type="button"
                  aria-pressed={filters.mar}
                  onClick={() => onFilterChange({ mar: !filters.mar })}
                >
                  Beira-mar
                </button>
                <button
                  id="axisf"
                  type="button"
                  aria-pressed={filters.axis}
                  onClick={() => onFilterChange({ axis: !filters.axis })}
                >
                  Produtos Axis
                </button>
              </div>
            </div>

            <div className="search-fields">
              <div className="search-field search-field--query">
                <label htmlFor="q">Buscar</label>
                <div className="search-input-wrap">
                  <SearchIcon width={17} height={17} />
                  <input
                    id="q"
                    type="search"
                    placeholder="Nome, construtora ou praia"
                    autoComplete="off"
                    value={filters.q}
                    onChange={(e) => onFilterChange({ q: e.target.value })}
                  />
                </div>
              </div>

              <div className="search-field">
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

              <div className="search-field">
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

              <div className="search-field">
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

              <div className="search-field">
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

              <button type="submit" className="btn search-submit">
                Explorar
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
