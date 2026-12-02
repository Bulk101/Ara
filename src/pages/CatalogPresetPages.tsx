import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Truck, Zap, RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PRODUCTS } from '../data/products';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/formatters';
import { filterAndSortProducts } from '../utils/productFilters';
import { DEFAULT_FILTERS, FilterBar, FilterState } from '../components/product/FilterBar';
import { ProductCard } from '../components/product/ProductCard';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const DealsPage: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useStore();
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    offer: 'discount',
  });

  const items = useMemo(
    () => filterAndSortProducts(PRODUCTS, filters, language),
    [filters, language]
  );

  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6 pb-12">
      <Breadcrumbs items={[{ label: t('breadcrumbs.home'), to: '/' }, { label: t('nav.deals') }]} />

      <div className="rounded-2xl bg-[#FBF0E4] px-6 sm:px-10 py-8 mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#04382A]">
          {t('pages.dealsTitle')}
        </h1>
        <p className="mt-2 text-sm text-neutral-700 max-w-xl">{t('pages.dealsSubtitle')}</p>
      </div>

      <FilterBar
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters({ ...DEFAULT_FILTERS, offer: 'discount' })}
        totalCount={items.length}
      />

      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
};

export const WhatsNewPage: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useStore();
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    offer: 'newArrival',
    sortBy: 'newest',
  });

  const items = useMemo(
    () => filterAndSortProducts(PRODUCTS, filters, language),
    [filters, language]
  );

  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6 pb-12">
      <Breadcrumbs items={[{ label: t('breadcrumbs.home'), to: '/' }, { label: t('nav.whatsNew') }]} />

      <div className="rounded-2xl bg-[#F5F5F5] px-6 sm:px-10 py-8 mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-900">
          {t('pages.whatsNewTitle')}
        </h1>
        <p className="mt-2 text-sm text-neutral-600 max-w-xl">{t('pages.whatsNewSubtitle')}</p>
      </div>

      <FilterBar
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters({ ...DEFAULT_FILTERS, offer: 'newArrival', sortBy: 'newest' })}
        totalCount={items.length}
      />

      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
};

export const DeliveryPage: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useStore();

  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6 pb-14">
      <Breadcrumbs items={[{ label: t('breadcrumbs.home'), to: '/' }, { label: t('nav.delivery') }]} />

      <div className="rounded-2xl bg-[#FBF0E4] px-6 sm:px-10 py-10 mb-10">
        <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#04382A]">
          {t('pages.deliveryTitle')}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-neutral-700 max-w-2xl">
          {t('pages.deliverySubtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-neutral-200 p-6 space-y-3">
          <Truck className="h-6 w-6 text-[#E8891D]" />
          <h2 className="font-display text-lg font-bold text-neutral-900">
            {t('deliveryPage.standardTitle')}
          </h2>
          <p className="text-sm text-neutral-600 leading-relaxed">
            {t('deliveryPage.standardBody', {
              threshold: formatPrice(STORE_CONFIG.freeShippingThreshold, language),
              fee: formatPrice(STORE_CONFIG.standardShippingFee, language),
            })}
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-200 p-6 space-y-3">
          <Zap className="h-6 w-6 text-[#E8891D]" />
          <h2 className="font-display text-lg font-bold text-neutral-900">
            {t('deliveryPage.expressTitle')}
          </h2>
          <p className="text-sm text-neutral-600 leading-relaxed">
            {t('deliveryPage.expressBody')}
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-200 p-6 space-y-3">
          <RotateCcw className="h-6 w-6 text-[#E8891D]" />
          <h2 className="font-display text-lg font-bold text-neutral-900">
            {t('deliveryPage.returnsTitle')}
          </h2>
          <p className="text-sm text-neutral-600 leading-relaxed">
            {t('deliveryPage.returnsBody')}
          </p>
        </div>
      </div>
    </main>
  );
};

export const NotFoundPage: React.FC = () => {
  const { t } = useTranslation();
  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6 py-24 text-center">
      <p className="font-display text-5xl font-extrabold text-[#04382A]">
        {t('pages.notFoundCode')}
      </p>
      <h1 className="mt-3 font-display text-2xl font-bold text-neutral-900">
        {t('pages.notFoundTitle')}
      </h1>
      <p className="mt-2 text-sm text-neutral-500 max-w-md mx-auto">
        {t('pages.notFoundBody')}
      </p>
      <Link
        to="/"
        className="mt-7 inline-block rounded-full bg-[#04382A] px-7 py-3 text-sm font-semibold text-white hover:bg-[#0B4D3B]"
      >
        {t('pages.backHome')}
      </Link>
    </main>
  );
};
