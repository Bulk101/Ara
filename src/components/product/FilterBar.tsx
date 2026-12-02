import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CategoryId, ApplianceType, MaterialType } from '../../types/product';
import { CATEGORIES } from '../../data/categories';
import { useStore } from '../../context/StoreContext';

export interface FilterState {
  category: CategoryId | 'all';
  type: ApplianceType | 'all';
  price: 'all' | 'under50' | '50to150' | '150to350' | 'over350';
  review: 'all' | '4plus' | '45plus' | '48plus';
  color: string;
  material: MaterialType | 'all';
  offer: 'all' | 'discount' | 'freeShipping' | 'newArrival';
  sortBy: 'featured' | 'priceAsc' | 'priceDesc' | 'rating' | 'newest';
}

export const DEFAULT_FILTERS: FilterState = {
  category: 'all',
  type: 'all',
  price: 'all',
  review: 'all',
  color: 'all',
  material: 'all',
  offer: 'all',
  sortBy: 'featured',
};

interface FilterBarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  totalCount: number;
}

const COLOR_OPTIONS = [
  { id: 'silver', label: { en: 'Stainless / Silver', fr: 'Inox / Argent' }, hex: '#9CA3AF' },
  { id: 'black', label: { en: 'Matte Black / Graphite', fr: 'Noir Mat / Graphite' }, hex: '#18181B' },
  { id: 'white', label: { en: 'Pearl / Arctic White', fr: 'Blanc Perle / Arctique' }, hex: '#E5E7EB' },
  { id: 'blue', label: { en: 'Blue & White', fr: 'Bleu & Blanc' }, hex: '#2563EB' },
  { id: 'gold', label: { en: 'Champagne Gold', fr: 'Or Champagne' }, hex: '#D4AF37' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onChange,
  onReset,
  totalCount,
}) => {
  const { t } = useTranslation();
  const { language } = useStore();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.type !== 'all' ||
    filters.price !== 'all' ||
    filters.review !== 'all' ||
    filters.color !== 'all' ||
    filters.material !== 'all' ||
    filters.offer !== 'all';

  const setField = <K extends keyof FilterState>(key: K, val: FilterState[K]) => {
    onChange({ ...filters, [key]: val });
    setOpenMenu(null);
  };

  const renderDropdownPill = (
    key: string,
    label: string,
    isActive: boolean,
    options: Array<{ value: string; label: string }>,
    currentVal: string,
    onSelect: (val: string) => void
  ) => (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpenMenu(openMenu === key ? null : key)}
        aria-expanded={openMenu === key}
        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
          isActive
            ? 'bg-[#04382A] text-white'
            : 'bg-[#F5F5F5] text-neutral-800 hover:bg-neutral-200/80'
        }`}
      >
        <span>{label}</span>
        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      {openMenu === key && (
        <div
          className="absolute left-0 top-full mt-2 w-52 rounded-2xl bg-white py-1.5 shadow-xl ring-1 ring-black/8 z-30"
          role="menu"
        >
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="menuitem"
              onClick={() => onSelect(opt.value)}
              className={`flex w-full items-center justify-between px-4 py-2 text-left text-xs transition-colors hover:bg-neutral-50 ${
                currentVal === opt.value
                  ? 'font-bold text-[#04382A] bg-[#04382A]/5'
                  : 'text-neutral-700'
              }`}
            >
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-3" ref={barRef}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {renderDropdownPill(
            'type',
            filters.type === 'all' ? t('filters.type') : t(`filters.types.${filters.type}`),
            filters.type !== 'all',
            [
              { value: 'all', label: t('filters.allOption') },
              { value: 'fridge-freezer', label: t('filters.types.fridge-freezer') },
              { value: 'climate', label: t('filters.types.climate') },
              { value: 'cooking', label: t('filters.types.cooking') },
              { value: 'tv-audio', label: t('filters.types.tv-audio') },
              { value: 'laundry-iron', label: t('filters.types.laundry-iron') },
              { value: 'water-dispenser', label: t('filters.types.water-dispenser') },
            ],
            filters.type,
            (v) => setField('type', v as FilterState['type'])
          )}

          {renderDropdownPill(
            'price',
            filters.price === 'all' ? t('filters.price') : t(`filters.prices.${filters.price}`),
            filters.price !== 'all',
            [
              { value: 'all', label: t('filters.allOption') },
              { value: 'under50', label: t('filters.prices.under50') },
              { value: '50to150', label: t('filters.prices.50to150') },
              { value: '150to350', label: t('filters.prices.150to350') },
              { value: 'over350', label: t('filters.prices.over350') },
            ],
            filters.price,
            (v) => setField('price', v as FilterState['price'])
          )}

          {renderDropdownPill(
            'review',
            filters.review === 'all' ? t('filters.review') : t(`filters.reviews.${filters.review}`),
            filters.review !== 'all',
            [
              { value: 'all', label: t('filters.allOption') },
              { value: '4plus', label: t('filters.reviews.4plus') },
              { value: '45plus', label: t('filters.reviews.45plus') },
              { value: '48plus', label: t('filters.reviews.48plus') },
            ],
            filters.review,
            (v) => setField('review', v as FilterState['review'])
          )}

          {renderDropdownPill(
            'color',
            filters.color === 'all'
              ? t('filters.color')
              : COLOR_OPTIONS.find((c) => c.id === filters.color)?.label[language] || t('filters.color'),
            filters.color !== 'all',
            [
              { value: 'all', label: t('filters.allOption') },
              ...COLOR_OPTIONS.map((c) => ({ value: c.id, label: c.label[language] })),
            ],
            filters.color,
            (v) => setField('color', v)
          )}

          {renderDropdownPill(
            'material',
            filters.material === 'all'
              ? t('filters.material')
              : t(`filters.materials.${filters.material}`),
            filters.material !== 'all',
            [
              { value: 'all', label: t('filters.allOption') },
              { value: 'stainless', label: t('filters.materials.stainless') },
              { value: 'glass', label: t('filters.materials.glass') },
              { value: 'aluminum', label: t('filters.materials.aluminum') },
              { value: 'polymer', label: t('filters.materials.polymer') },
              { value: 'ceramic', label: t('filters.materials.ceramic') },
            ],
            filters.material,
            (v) => setField('material', v as FilterState['material'])
          )}

          {renderDropdownPill(
            'offer',
            filters.offer === 'all' ? t('filters.offer') : t(`filters.offers.${filters.offer}`),
            filters.offer !== 'all',
            [
              { value: 'all', label: t('filters.allOption') },
              { value: 'discount', label: t('filters.offers.discount') },
              { value: 'freeShipping', label: t('filters.offers.freeShipping') },
              { value: 'newArrival', label: t('filters.offers.newArrival') },
            ],
            filters.offer,
            (v) => setField('offer', v as FilterState['offer'])
          )}

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-4 py-2 text-xs sm:text-[13px] font-medium text-neutral-800 hover:bg-neutral-200/80 transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t('filters.allFilters')}</span>
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'sort' ? null : 'sort')}
            aria-expanded={openMenu === 'sort'}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs sm:text-[13px] font-medium text-neutral-800 hover:border-[#04382A] transition-colors whitespace-nowrap shrink-0"
          >
            <span>
              {t('filters.sortBy')}
              {filters.sortBy !== 'featured' ? `: ${t(`filters.sortOptions.${filters.sortBy}`)}` : ''}
            </span>
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {openMenu === 'sort' && (
            <div
              className="absolute right-0 top-full mt-2 w-48 rounded-2xl bg-white py-1.5 shadow-xl ring-1 ring-black/8 z-30"
              role="menu"
            >
              {(['featured', 'priceAsc', 'priceDesc', 'rating', 'newest'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  role="menuitem"
                  onClick={() => setField('sortBy', opt)}
                  className={`flex w-full items-center px-4 py-2 text-left text-xs hover:bg-neutral-50 ${
                    filters.sortBy === opt ? 'font-bold text-[#04382A] bg-[#04382A]/5' : 'text-neutral-700'
                  }`}
                >
                  {t(`filters.sortOptions.${opt}`)}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-neutral-500 tabular-nums mr-1">
            {t('filters.showingCount', { count: totalCount })}
          </span>

          {filters.category !== 'all' && (
            <button
              type="button"
              onClick={() => setField('category', 'all')}
              className="inline-flex items-center gap-1 rounded-full bg-[#04382A]/10 px-3 py-1 font-medium text-[#04382A]"
            >
              <span>{CATEGORIES.find((c) => c.id === filters.category)?.name[language]}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.type !== 'all' && (
            <button
              type="button"
              onClick={() => setField('type', 'all')}
              className="inline-flex items-center gap-1 rounded-full bg-[#04382A]/10 px-3 py-1 font-medium text-[#04382A]"
            >
              <span>{t(`filters.types.${filters.type}`)}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.price !== 'all' && (
            <button
              type="button"
              onClick={() => setField('price', 'all')}
              className="inline-flex items-center gap-1 rounded-full bg-[#04382A]/10 px-3 py-1 font-medium text-[#04382A]"
            >
              <span>{t(`filters.prices.${filters.price}`)}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.review !== 'all' && (
            <button
              type="button"
              onClick={() => setField('review', 'all')}
              className="inline-flex items-center gap-1 rounded-full bg-[#04382A]/10 px-3 py-1 font-medium text-[#04382A]"
            >
              <span>{t(`filters.reviews.${filters.review}`)}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.color !== 'all' && (
            <button
              type="button"
              onClick={() => setField('color', 'all')}
              className="inline-flex items-center gap-1 rounded-full bg-[#04382A]/10 px-3 py-1 font-medium text-[#04382A]"
            >
              <span>{COLOR_OPTIONS.find((c) => c.id === filters.color)?.label[language]}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.material !== 'all' && (
            <button
              type="button"
              onClick={() => setField('material', 'all')}
              className="inline-flex items-center gap-1 rounded-full bg-[#04382A]/10 px-3 py-1 font-medium text-[#04382A]"
            >
              <span>{t(`filters.materials.${filters.material}`)}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.offer !== 'all' && (
            <button
              type="button"
              onClick={() => setField('offer', 'all')}
              className="inline-flex items-center gap-1 rounded-full bg-[#04382A]/10 px-3 py-1 font-medium text-[#04382A]"
            >
              <span>{t(`filters.offers.${filters.offer}`)}</span>
              <X className="h-3 w-3" />
            </button>
          )}

          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold text-neutral-600 underline underline-offset-2 hover:text-[#04382A] ml-1"
          >
            {t('filters.clearAll')}
          </button>
        </div>
      )}

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-full max-w-sm flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4">
              <h2 className="font-display text-lg font-bold text-neutral-900">
                {t('filters.allFilters')}
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={t('nav.close')}
                className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              <div>
                <h3 className="text-xs font-semibold text-neutral-500 mb-2.5">
                  {t('filters.category')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onChange({ ...filters, category: 'all' })}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                      filters.category === 'all'
                        ? 'bg-[#04382A] text-white'
                        : 'bg-[#F5F5F5] text-neutral-800'
                    }`}
                  >
                    {t('filters.allOption')}
                  </button>
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onChange({ ...filters, category: c.id })}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                        filters.category === c.id
                          ? 'bg-[#04382A] text-white'
                          : 'bg-[#F5F5F5] text-neutral-800'
                      }`}
                    >
                      {c.name[language]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-neutral-500 mb-2.5">
                  {t('filters.type')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      'all',
                      'fridge-freezer',
                      'climate',
                      'cooking',
                      'tv-audio',
                      'laundry-iron',
                      'water-dispenser',
                    ] as const
                  ).map((typeKey) => (
                    <button
                      key={typeKey}
                      type="button"
                      onClick={() => onChange({ ...filters, type: typeKey })}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                        filters.type === typeKey
                          ? 'bg-[#04382A] text-white'
                          : 'bg-[#F5F5F5] text-neutral-800'
                      }`}
                    >
                      {typeKey === 'all' ? t('filters.allOption') : t(`filters.types.${typeKey}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-neutral-500 mb-2.5">
                  {t('filters.price')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(['all', 'under50', '50to150', '150to350', 'over350'] as const).map((pKey) => (
                    <button
                      key={pKey}
                      type="button"
                      onClick={() => onChange({ ...filters, price: pKey })}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                        filters.price === pKey
                          ? 'bg-[#04382A] text-white'
                          : 'bg-[#F5F5F5] text-neutral-800'
                      }`}
                    >
                      {pKey === 'all' ? t('filters.allOption') : t(`filters.prices.${pKey}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-neutral-500 mb-2.5">
                  {t('filters.color')}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {COLOR_OPTIONS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() =>
                        onChange({
                          ...filters,
                          color: filters.color === c.id ? 'all' : c.id,
                        })
                      }
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium border ${
                        filters.color === c.id
                          ? 'border-[#04382A] bg-[#04382A]/5 text-[#04382A]'
                          : 'border-neutral-200 text-neutral-700'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/10"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.label[language]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-neutral-500 mb-2.5">
                  {t('filters.material')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(['all', 'stainless', 'glass', 'aluminum', 'polymer', 'ceramic'] as const).map(
                    (matKey) => (
                      <button
                        key={matKey}
                        type="button"
                        onClick={() => onChange({ ...filters, material: matKey })}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                          filters.material === matKey
                            ? 'bg-[#04382A] text-white'
                            : 'bg-[#F5F5F5] text-neutral-800'
                        }`}
                      >
                        {matKey === 'all'
                          ? t('filters.allOption')
                          : t(`filters.materials.${matKey}`)}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-neutral-100 p-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setDrawerOpen(false);
                }}
                className="flex-1 rounded-full border border-neutral-300 py-2.5 text-sm font-semibold text-neutral-800 hover:bg-neutral-50"
              >
                {t('filters.clearAll')}
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex-1 rounded-full bg-[#04382A] py-2.5 text-sm font-semibold text-white hover:bg-[#0B4D3B]"
              >
                {t('filters.apply')}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
