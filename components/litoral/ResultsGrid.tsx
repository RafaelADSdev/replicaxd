import { ProductCard } from '@/components/litoral/ProductCard';
import type { Produto } from '@/lib/litoral/types';

interface ResultsGridProps {
  filteredList: Produto[];
  visibleList: Produto[];
  destaqueCount: number;
  withPricesCount: number;
  hasFilter: boolean;
  valueFilter: string;
  onClearFilters: () => void;
  onLoadMore: () => void;
}

export function ResultsGrid({
  filteredList,
  visibleList,
  destaqueCount,
  withPricesCount,
  hasFilter,
  valueFilter,
  onClearFilters,
  onLoadMore,
}: ResultsGridProps) {
  const displayedTotal = filteredList.length + (hasFilter ? 0 : destaqueCount);
  const label = displayedTotal === 1 ? 'empreendimento' : 'empreendimentos';
  const remaining = filteredList.length - visibleList.length;

  return (
    <section className="catalog-section" id="busca">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2>Empreendimentos no litoral</h2>
            <p>
              Seleção completa em Tamandaré, Carneiros, Muro Alto, Porto de Galinhas, Cupe e Alagoas.
            </p>
          </div>
        </div>

        <div className="catalog-meta">
          <div id="cnt" aria-live="polite">
            <b>{displayedTotal}</b> {label}
            {valueFilter !== 'ALL'
              ? ` · só ${withPricesCount} têm valor cadastrado; os demais não aparecem neste filtro`
              : ''}
          </div>
          <button
            type="button"
            className="text-link"
            id="clr"
            hidden={!hasFilter}
            onClick={onClearFilters}
          >
            Limpar filtros
          </button>
        </div>

        <div className="property-grid" id="grid">
          {visibleList.length > 0 ? (
            visibleList.map((item) => <ProductCard key={item.slug} item={item} />)
          ) : (
            <div className="empty-state">
              <h3>Nenhum empreendimento encontrado</h3>
              <p>Nenhum imóvel corresponde à combinação atual de filtros.</p>
              <button
                type="button"
                className="btn"
                id="clr2"
                onClick={onClearFilters}
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>

        {remaining > 0 ? (
          <div className="load-more-wrap">
            <button
              type="button"
              className="btn-outline"
              id="more"
              onClick={onLoadMore}
            >
              Ver mais ({remaining})
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
