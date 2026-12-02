import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Product } from '../../types/product';
import { useStore } from '../../context/StoreContext';
import { splitPriceParts } from '../../utils/formatters';
import { ProductVisual } from '../common/ProductVisual';
import { StarRating } from '../common/StarRating';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t } = useTranslation();
  const { language, addToCart, isInCart, toggleWishlist, isWishlisted } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const defaultVariant = product.variants[0];
  const priceParts = splitPriceParts(product.price, language);
  const inCart = isInCart(product.id);
  const wishlisted = isWishlisted(product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, defaultVariant.id, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article className="group flex flex-col">
      {/* Product Image Tile (#F5F5F5) */}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F5F5F5] transition-transform duration-200 group-hover:-translate-y-0.5">
        <Link to={`/product/${product.id}`} className="block h-full w-full p-4">
          <ProductVisual
            media={defaultVariant.media[0]}
            alt={product.name[language]}
            className="group-hover:scale-[1.03]"
          />
        </Link>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? t('product.removeFromWishlist') : t('product.addToWishlist')}
          aria-pressed={wishlisted}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-700 shadow-sm hover:scale-105 transition-all"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              wishlisted ? 'fill-rose-500 text-rose-500' : 'text-neutral-700'
            }`}
          />
        </button>
      </div>

      {/* Title + Superscript Price Row */}
      <div className="mt-3.5 flex items-baseline justify-between gap-2">
        <Link
          to={`/product/${product.id}`}
          className="font-display text-sm sm:text-[15px] font-bold text-neutral-900 hover:text-[#04382A] transition-colors truncate"
        >
          {product.name[language]}
        </Link>

        <span className="shrink-0 font-display text-sm sm:text-[15px] font-bold text-neutral-900 tabular-nums">
          {priceParts.symbolPosition === 'before' && (
            <sup className="text-[10px] font-bold mr-0.5">{priceParts.symbol}</sup>
          )}
          {priceParts.whole}
          {priceParts.fraction && (
            <sup className="text-[10px] font-bold ml-0.5">.{priceParts.fraction}</sup>
          )}
          {priceParts.symbolPosition === 'after' && (
            <span className="text-[10px] font-bold ml-1 text-neutral-700">{priceParts.symbol}</span>
          )}
        </span>
      </div>

      {/* 1-Line Muted Description */}
      <p className="mt-1 text-xs text-neutral-500 truncate">
        {product.shortDescription[language]}
      </p>

      {/* 5-Star Green Rating */}
      <div className="mt-2">
        <StarRating rating={product.rating} reviewCount={product.reviewCount} />
      </div>

      {/* Add to Cart Pill Button (turns filled green when added / in cart) */}
      <div className="mt-3.5">
        <button
          type="button"
          onClick={handleAdd}
          className={`inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2 text-xs sm:text-[13px] font-semibold transition-all duration-150 whitespace-nowrap ${
            justAdded || inCart
              ? 'bg-[#04382A] text-white border border-[#04382A] hover:bg-[#0B4D3B]'
              : 'bg-white text-neutral-900 border border-neutral-900/75 hover:bg-[#04382A] hover:text-white hover:border-[#04382A]'
          }`}
        >
          {(justAdded || inCart) && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>{justAdded || inCart ? t('product.addedToCart') : t('product.addToCart')}</span>
        </button>
      </div>
    </article>
  );
};
