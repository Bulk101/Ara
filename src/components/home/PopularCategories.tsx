import React from 'react';
import { useTranslation } from 'react-i18next';
import { CATEGORIES } from '../../data/categories';
import { CategoryId } from '../../types/product';
import { useStore } from '../../context/StoreContext';
import { ProductVisual } from '../common/ProductVisual';

interface PopularCategoriesProps {
  activeCategory: CategoryId | 'all';
  onSelectCategory: (category: CategoryId) => void;
}

export const PopularCategories: React.FC<PopularCategoriesProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const { t } = useTranslation();
  const { language } = useStore();

  return (
    <section className="mt-14 pt-6 border-t border-neutral-100">
      <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-900 mb-6">
        {t('home.popularCategories')}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-4 rounded-2xl p-3.5 text-left transition-all border ${
                isSelected
                  ? 'border-[#04382A] bg-[#04382A]/5'
                  : 'border-neutral-100 bg-[#F9FAFB] hover:border-neutral-200 hover:bg-[#F5F5F5]'
              }`}
            >
              <div className="h-16 w-16 shrink-0 rounded-xl bg-white p-1.5 shadow-xs overflow-hidden">
                <ProductVisual
                  media={
                    cat.imageSrc
                      ? { kind: 'photo', src: cat.imageSrc, blendMultiply: cat.blendMultiply }
                      : { kind: 'artwork', shape: cat.artworkShape, accentHex: cat.accentHex }
                  }
                  alt={cat.name[language]}
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-neutral-900">
                  {cat.name[language]}
                </p>
                <p className="mt-0.5 text-xs text-neutral-500 tabular-nums">
                  {t('home.itemsAvailable', { count: cat.itemCount })}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
