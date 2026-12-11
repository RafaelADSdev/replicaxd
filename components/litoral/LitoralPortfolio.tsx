'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ContactFooter } from '@/components/litoral/ContactFooter';
import { FeaturedBanner } from '@/components/litoral/FeaturedBanner';
import { HeroSearch } from '@/components/litoral/HeroSearch';
import { LightboxModal } from '@/components/litoral/LightboxModal';
import { ProductDetail } from '@/components/litoral/ProductDetail';
import type { LightboxPayload } from '@/components/litoral/ProductMediaSections';
import { ResultsGrid } from '@/components/litoral/ResultsGrid';
import { SiteNav } from '@/components/litoral/SiteNav';
import {
  DEFAULT_FILTERS,
  PER_PAGE,
  filterProdutos,
  getBedroomOptions,
  getRegionOptions,
  temFiltro,
} from '@/lib/litoral/filters';
import type { FilterState, Produto } from '@/lib/litoral/types';

interface LitoralPortfolioProps {
  imoveis: Produto[];
}

export function LitoralPortfolio({ imoveis }: LitoralPortfolioProps) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);

  const lastYRef = useRef(0);
  const activeSlugRef = useRef<string | null>(null);

  const regionOptions = useMemo(() => getRegionOptions(imoveis), [imoveis]);
  const bedroomOptions = useMemo(() => getBedroomOptions(imoveis), [imoveis]);
  const destaqueItem = useMemo(() => imoveis.find((i) => i.destaque), [imoveis]);
  const heroPhoto = useMemo(
    () => (imoveis.find((i) => i.destaque && i.photos[0]) || imoveis.find((i) => i.photos[0]))?.photos[0] || null,
    [imoveis],
  );
  const withPricesCount = useMemo(
    () => imoveis.filter((i) => Object.keys(i.precos).length > 0).length,
    [imoveis],
  );
  const destaqueCount = useMemo(() => imoveis.filter((i) => i.destaque).length, [imoveis]);

  const hasFilter = temFiltro(filters);
  const filteredList = useMemo(() => filterProdutos(imoveis, filters), [imoveis, filters]);
  const visibleList = useMemo(() => filteredList.slice(0, page * PER_PAGE), [filteredList, page]);

  const activeProduct = useMemo(
    () => (activeSlug ? imoveis.find((x) => x.slug === activeSlug) || null : null),
    [imoveis, activeSlug],
  );

  useEffect(() => {
    const syncRoute = () => {
      const hash = window.location.hash.slice(1);
      setLightbox(null);

      if (hash.startsWith('p-')) {
        const slug = hash.slice(2);
        const found = imoveis.find((x) => x.slug === slug);
        if (found) {
          if (activeSlugRef.current === null) {
            lastYRef.current = window.scrollY;
          }
          activeSlugRef.current = found.slug;
          setActiveSlug(found.slug);
          document.title = `${found.n} — Stüpp por Nogueira`;
          window.scrollTo(0, 0);
          return;
        }
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }

      const wasProd = activeSlugRef.current !== null;
      activeSlugRef.current = null;
      setActiveSlug(null);
      document.title = 'Stüpp por Nogueira — Litoral';

      if (hash === 'busca') {
        requestAnimationFrame(() => {
          document.getElementById('busca')?.scrollIntoView();
        });
      } else if (wasProd) {
        requestAnimationFrame(() => {
          window.scrollTo(0, lastYRef.current);
        });
      } else {
        window.scrollTo(0, 0);
      }
    };

    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, [imoveis]);

  const handleFilterChange = useCallback((patch: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    setPage(1);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  }, []);

  const handleSearchSubmit = useCallback(() => {
    document.getElementById('busca')?.scrollIntoView();
  }, []);

  const handleCloseLightbox = useCallback(() => setLightbox(null), []);
  const handleStepLightbox = useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev || prev.images.length === 0) return prev;
      return {
        ...prev,
        index: (prev.index + delta + prev.images.length) % prev.images.length,
      };
    });
  }, []);

  return (
    <>
      <SiteNav />
      {activeProduct ? (
        <ProductDetail
          key={activeProduct.slug}
          item={activeProduct}
          allProdutos={imoveis}
          onOpenLightbox={setLightbox}
        />
      ) : (
        <div id="home">
          <HeroSearch
            heroPhoto={heroPhoto}
            filters={filters}
            regionOptions={regionOptions}
            bedroomOptions={bedroomOptions}
            onFilterChange={handleFilterChange}
            onSearchSubmit={handleSearchSubmit}
          />
          <FeaturedBanner item={destaqueItem} />
          <ResultsGrid
            filteredList={filteredList}
            visibleList={visibleList}
            destaqueCount={destaqueCount}
            withPricesCount={withPricesCount}
            hasFilter={hasFilter}
            valueFilter={filters.val}
            onClearFilters={handleClearFilters}
            onLoadMore={() => setPage((p) => p + 1)}
          />
        </div>
      )}
      <ContactFooter />
      <LightboxModal
        payload={lightbox}
        onClose={handleCloseLightbox}
        onStep={handleStepLightbox}
      />
    </>
  );
}
