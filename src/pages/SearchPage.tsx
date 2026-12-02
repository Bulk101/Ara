import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { filterAndSortProducts } from '../utils/productFilters';
import { DEFAULT_FILTERS, FilterBar, FilterState } from '../components/product/FilterBar';
import { ProductCard } from '../components/product/ProductCard';

export const SearchPage: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useStore();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const results = useMemo(
    () => filterAndSortProducts(PRODUCTS, filters, language, query),
    [filters, language, query]
  );

  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-6">
      <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900">
        {t('pages.searchTitle', { query })}
      </h1>

      <FilterBar
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        totalCount={results.length}
      />

      {results.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-200 py-16 px-6 text-center">
          <SearchX className="h-10 w-10 text-neutral-400 mb-3" />
          <h2 className="font-display text-lg font-bold text-neutral-900">
            {t('filters.emptyTitle')}
          </h2>
          <p className="mt-1 text-sm text-neutral-500 max-w-md">{t('filters.emptyBody')}</p>
          <Link
            to="/"
            className="mt-6 rounded-full bg-[#04382A] px-6 py-2.5 text-sm font-semibold text-white"
          >
            {t('pages.backHome')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};
