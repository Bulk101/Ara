import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SearchX } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CategoryId, ApplianceType } from '../types/product';
import { useStore } from '../context/StoreContext';
import { HeroBanner } from '../components/home/HeroBanner';
import { PopularCategories } from '../components/home/PopularCategories';
import { FilterBar, FilterState, DEFAULT_FILTERS } from '../components/product/FilterBar';
import { ProductCard } from '../components/product/ProductCard';
import { ProductGridSkeleton } from '../components/common/Skeletons';
import { filterAndSortProducts } from '../utils/productFilters';

const PAGE_SIZE = 12;

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const gridRef = useRef<HTMLDivElement>(null);

  const initialCategory = (searchParams.get('category') as CategoryId | null) || 'all';
  const initialType = (searchParams.get('type') as ApplianceType | null) || 'all';

  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    category: initialCategory,
    type: initialType,
  });
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isLoading, setIsLoading] = useState(false);

  // Sync URL query parameters when navigating from Header categories or Footer links
  useEffect(() => {
    const catParam = (searchParams.get('category') as CategoryId | null) || 'all';
    const typeParam = (searchParams.get('type') as ApplianceType | null) || 'all';
    setFilters((prev) => ({
      ...prev,
      category: catParam,
      type: typeParam,
    }));
  }, [searchParams]);

  const triggerLoadingPulse = () => {
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 220);
  };

  const handleFilterChange = (next: FilterState) => {
    setFilters(next);
    setVisibleCount(PAGE_SIZE);
    triggerLoadingPulse();

    const params = new URLSearchParams();
    if (next.category !== 'all') params.set('category', next.category);
    if (next.type !== 'all') params.set('type', next.type);
    setSearchParams(params, { replace: true });
  };

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
    triggerLoadingPulse();
  };

  const handleSelectCategory = (category: CategoryId) => {
    const nextCat = filters.category === category ? 'all' : category;
    handleFilterChange({
      ...filters,
      category: nextCat,
      type: 'all',
    });
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, filters, language),
    [filters, language]
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const isDefaultListing =
    filters.category === 'all' &&
    filters.type === 'all' &&
    filters.price === 'all' &&
    filters.review === 'all' &&
    filters.color === 'all' &&
    filters.material === 'all' &&
    filters.offer === 'all';

  return (
    <main>
      <HeroBanner />

      <div ref={gridRef} className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-8 pb-6">
        <FilterBar
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleReset}
          totalCount={filteredProducts.length}
        />

        <div className="mt-8 mb-6 flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-900">
            {isDefaultListing ? t('home.sectionTitle') : t('home.filteredTitle')}
          </h2>
          {filteredProducts.length > 0 && (
            <span className="text-xs text-neutral-500 tabular-nums">
              {t('home.showingProgress', {
                shown: visibleProducts.length,
                total: filteredProducts.length,
              })}
            </span>
          )}
        </div>

        {isLoading ? (
          <ProductGridSkeleton count={8} />
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-200 bg-neutral-50/60 px-6 py-16 text-center">
            <SearchX className="h-10 w-10 text-neutral-400 mb-3" />
            <h3 className="font-display text-lg font-bold text-neutral-900">
              {t('filters.emptyTitle')}
            </h3>
            <p className="mt-1 text-sm text-neutral-500 max-w-md">{t('filters.emptyBody')}</p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 rounded-full bg-[#04382A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4D3B] transition-colors"
            >
              {t('filters.clearAll')}
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 8)}
                  className="rounded-full border border-neutral-300 bg-white px-8 py-3 text-sm font-semibold text-neutral-900 hover:border-[#04382A] hover:text-[#04382A] transition-colors"
                >
                  {t('home.loadMore')}
                </button>
              </div>
            )}
          </>
        )}

        <PopularCategories
          activeCategory={filters.category}
          onSelectCategory={handleSelectCategory}
        />
      </div>
    </main>
  );
};
