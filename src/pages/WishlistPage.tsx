import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../utils/formatters';
import { ProductVisual } from '../components/common/ProductVisual';
import { StarRating } from '../components/common/StarRating';

export const WishlistPage: React.FC = () => {
  const { t } = useTranslation();
  const { language, wishlist, toggleWishlist, addToCart, pushToast } = useStore();

  const savedProducts = wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleMoveToCart = (product: NonNullable<(typeof savedProducts)[number]>) => {
    addToCart(product.id, product.variants[0].id, 1);
    toggleWishlist(product.id);
    pushToast(t('toasts.movedToCart', { name: product.name[language] }));
  };

  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10">
      <div className="flex items-baseline justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900">
            {t('wishlist.title')}
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            {t('wishlist.subtitle', { count: savedProducts.length })}
          </p>
        </div>
      </div>

      {savedProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-200 py-16 px-6 text-center">
          <Heart className="h-10 w-10 text-neutral-300 mb-3" />
          <h2 className="font-display text-lg font-bold text-neutral-900">
            {t('wishlist.emptyTitle')}
          </h2>
          <p className="mt-1 text-sm text-neutral-500 max-w-md">{t('wishlist.emptyBody')}</p>
          <Link
            to="/"
            className="mt-6 rounded-full bg-[#04382A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4D3B]"
          >
            {t('wishlist.browseProducts')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {savedProducts.map((product) => (
            <article key={product.id} className="flex flex-col">
              <div className="relative aspect-square rounded-2xl bg-[#F5F5F5] p-4 overflow-hidden">
                <Link to={`/product/${product.id}`} className="block h-full w-full">
                  <ProductVisual
                    media={product.variants[0].media[0]}
                    alt={product.name[language]}
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={t('product.removeFromWishlist')}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-neutral-600 shadow-sm hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <Link
                  to={`/product/${product.id}`}
                  className="font-display text-sm font-bold text-neutral-900 truncate"
                >
                  {product.name[language]}
                </Link>
                <span className="font-display text-sm font-bold text-neutral-900 tabular-nums shrink-0">
                  {formatPrice(product.price, language)}
                </span>
              </div>
              <div className="mt-1.5">
                <StarRating rating={product.rating} reviewCount={product.reviewCount} />
              </div>
              <button
                type="button"
                onClick={() => handleMoveToCart(product)}
                className="mt-3 rounded-full bg-[#04382A] py-2 px-4 text-xs font-semibold text-white hover:bg-[#0B4D3B] transition-colors"
              >
                {t('cart.moveToCart')}
              </button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};
