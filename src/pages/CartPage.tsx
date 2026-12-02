import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, Heart, ShoppingBag } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { STORE_CONFIG } from '../config/store';
import { formatPrice } from '../utils/formatters';
import { ProductVisual } from '../components/common/ProductVisual';

export const CartPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    language,
    cart,
    cartTotals,
    promoCode,
    applyPromoCode,
    removePromoCode,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = applyPromoCode(couponInput);
    setCouponError(!ok);
    if (ok) setCouponInput('');
  };

  const remainingForFreeShipping = Math.max(
    0,
    STORE_CONFIG.freeShippingThreshold - cartTotals.subtotal
  );

  if (cart.length === 0) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 sm:px-6 py-20 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F5F5F5] text-neutral-400 mb-5">
          <ShoppingBag className="h-9 w-9" />
        </div>
        <h1 className="font-display text-2xl font-bold text-neutral-900">
          {t('cart.emptyTitle')}
        </h1>
        <p className="mt-2 text-sm text-neutral-500 max-w-md mx-auto">{t('cart.emptyBody')}</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-[#04382A] px-7 py-3 text-sm font-semibold text-white hover:bg-[#0B4D3B] transition-colors"
        >
          {t('cart.continueShopping')}
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10">
      <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">
        {t('cart.title')}
      </h1>

      <p className="text-xs font-medium text-[#04382A] mb-7">
        {remainingForFreeShipping > 0
          ? t('cart.freeShippingProgress', {
              amount: formatPrice(remainingForFreeShipping, language),
            })
          : t('cart.freeShippingUnlocked')}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Line Items */}
        <div className="lg:col-span-8 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 px-5 sm:px-6">
          {cart.map((item) => {
            const product = PRODUCTS.find((p) => p.id === item.productId);
            if (!product) return null;
            const variant =
              product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];

            const handleSaveForLater = () => {
              if (!isWishlisted(product.id)) {
                toggleWishlist(product.id);
              }
              removeFromCart(item.key);
            };

            return (
              <div key={item.key} className="flex flex-col sm:flex-row gap-5 py-6">
                <Link
                  to={`/product/${product.id}`}
                  className="h-28 w-28 shrink-0 rounded-2xl bg-[#F5F5F5] p-2 overflow-hidden"
                >
                  <ProductVisual media={variant.media[0]} alt={product.name[language]} />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        to={`/product/${product.id}`}
                        className="font-display text-base font-bold text-neutral-900 hover:text-[#04382A]"
                      >
                        {product.name[language]}
                      </Link>
                      <p className="text-xs text-neutral-500 mt-1">
                        {variant.colorName[language]} · {formatPrice(item.unitPrice, language)}
                      </p>
                    </div>
                    <span className="font-display text-base font-bold text-neutral-900 tabular-nums">
                      {formatPrice(item.unitPrice * item.quantity, language)}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center rounded-full bg-[#F5F5F5] px-3 py-1.5 gap-4">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="text-neutral-700 hover:text-[#04382A]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-xs font-bold tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                        disabled={item.quantity >= variant.stock}
                        aria-label="Increase quantity"
                        className="text-neutral-700 hover:text-[#04382A] disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 text-xs">
                      <button
                        type="button"
                        onClick={handleSaveForLater}
                        className="inline-flex items-center gap-1 text-neutral-600 hover:text-[#04382A]"
                      >
                        <Heart className="h-3.5 w-3.5" />
                        <span>{t('cart.saveForLater')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="inline-flex items-center gap-1 text-neutral-500 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>{t('cart.remove')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-neutral-200 p-6 space-y-5 sticky top-24">
            <h2 className="font-display text-lg font-bold text-neutral-900">
              {t('checkout.orderSummary')}
            </h2>

            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value);
                    if (couponError) setCouponError(false);
                  }}
                  placeholder={t('cart.promoPlaceholder')}
                  className="flex-1 rounded-full bg-[#F5F5F5] px-4 py-2 text-xs text-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#04382A]/30"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#04382A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B4D3B] transition-colors whitespace-nowrap"
                >
                  {t('cart.applyCoupon')}
                </button>
              </div>
              {couponError && <p className="text-xs text-rose-600">{t('cart.couponInvalid')}</p>}
              {promoCode && (
                <div className="flex items-center justify-between text-xs text-[#04382A] font-medium">
                  <span>{t('cart.couponApplied', { code: promoCode.code })}</span>
                  <button
                    type="button"
                    onClick={removePromoCode}
                    className="underline hover:text-neutral-900"
                  >
                    {t('cart.removeCoupon')}
                  </button>
                </div>
              )}
            </form>

            <div className="space-y-2.5 border-t border-neutral-100 pt-4 text-sm">
              <div className="flex justify-between text-neutral-600">
                <span>{t('cart.subtotal')}</span>
                <span className="font-medium text-neutral-900 tabular-nums">
                  {formatPrice(cartTotals.subtotal, language)}
                </span>
              </div>

              {cartTotals.discount > 0 && promoCode && (
                <div className="flex justify-between text-[#04382A]">
                  <span>{t('cart.discount', { code: promoCode.code })}</span>
                  <span className="font-medium tabular-nums">
                    -{formatPrice(cartTotals.discount, language)}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-neutral-600">
                <span>{t('cart.delivery')}</span>
                <span className="font-medium text-neutral-900 tabular-nums">
                  {cartTotals.deliveryFee === 0
                    ? t('cart.free')
                    : formatPrice(cartTotals.deliveryFee, language)}
                </span>
              </div>

              <div className="flex justify-between text-neutral-600">
                <span>{t('cart.tax')}</span>
                <span className="font-medium text-neutral-900 tabular-nums">
                  {formatPrice(cartTotals.tax, language)}
                </span>
              </div>

              <div className="flex justify-between border-t border-neutral-100 pt-3 text-base font-bold text-neutral-900">
                <span>{t('cart.total')}</span>
                <span className="tabular-nums">{formatPrice(cartTotals.total, language)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="w-full rounded-full bg-[#04382A] py-3.5 text-sm font-semibold text-white hover:bg-[#0B4D3B] transition-colors"
            >
              {t('cart.proceedToCheckout')}
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
};
