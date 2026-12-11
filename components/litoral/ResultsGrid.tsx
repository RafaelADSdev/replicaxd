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
  const label = filteredList.length === 1 ? 'empreendimento' : 'empreendimentos';
  const remaining = filteredList.length - visibleList.length;

  return (
    <section className="res" id="busca">
      <div className="wrap">
        <div className="rh">
          <div className="n" id="cnt" aria-live="polite">
            <b>{displayedTotal}</b> {label}
            {valueFilter !== 'ALL'
              ? ` · só ${withPricesCount} têm valor cadastrado; os demais não aparecem neste filtro`
              : ''}
          </div>
          <button
            type="button"
            className="clr"
            id="clr"
            hidden={!hasFilter}
            onClick={onClearFilters}
          >
            Limpar filtros
          </button>
        </div>
        <div className="grid" id="grid">
          {visibleList.length > 0 ? (
            visibleList.map((item) => <ProductCard key={item.slug} item={item} />)
          ) : (
            <div className="empty">
              Nenhum empreendimento com esses filtros.
              <br />
              <button
                type="button"
                className="clr"
                id="clr2"
                style={{ marginTop: 20 }}
                onClick={onClearFilters}
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
        <button
          type="button"
          className="more-btn"
          id="more"
          hidden={visibleList.length >= filteredList.length}
          onClick={onLoadMore}
        >
          Ver mais ({remaining})
        </button>
      </div>
    </section>
  );
}
