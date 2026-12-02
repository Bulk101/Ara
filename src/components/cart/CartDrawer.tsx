import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { formatPrice } from '../../utils/formatters';
import { ProductVisual } from '../common/ProductVisual';

export const CartDrawer: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    language,
    cart,
    cartCount,
    cartTotals,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartDrawerOpen) {
        setIsCartDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [isCartDrawerOpen, setIsCartDrawerOpen]);

  if (!isCartDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={t('cart.title')}>
      <div
        className="fixed inset-0 bg-black/40 transition-opacity"
        onClick={() => setIsCartDrawerOpen(false)}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-neutral-900">
            {t('cart.miniTitle', { count: cartCount })}
          </h2>
          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label={t('nav.close')}
            className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F5F5] text-neutral-400 mb-4">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="font-display text-base font-bold text-neutral-900">
                {t('cart.emptyTitle')}
              </p>
              <p className="mt-1 text-sm text-neutral-500 max-w-xs">{t('cart.emptyBody')}</p>
              <button
                type="button"
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/');
                }}
                className="mt-6 rounded-full bg-[#04382A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4D3B] transition-colors"
              >
                {t('cart.continueShopping')}
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-100">
              {cart.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                const variant =
                  product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];

                return (
                  <li key={item.key} className="flex gap-4 py-4">
                    <Link
                      to={`/product/${product.id}`}
                      onClick={() => setIsCartDrawerOpen(false)}
                      className="h-20 w-20 shrink-0 rounded-xl bg-[#F5F5F5] p-1.5 overflow-hidden"
                    >
                      <ProductVisual
                        media={variant.media[0]}
                        alt={product.name[language]}
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            to={`/product/${product.id}`}
                            onClick={() => setIsCartDrawerOpen(false)}
                            className="text-sm font-semibold text-neutral-900 hover:text-[#04382A] truncate block"
                          >
                            {product.name[language]}
                          </Link>
                          <p className="text-xs text-neutral-500 mt-0.5">
                            {variant.colorName[language]}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-neutral-900 tabular-nums shrink-0">
                          {formatPrice(item.unitPrice * item.quantity, language)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center rounded-full bg-[#F5F5F5] px-2 py-1 gap-3">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="text-neutral-700 hover:text-[#04382A] p-0.5"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="text-xs font-semibold tabular-nums min-w-[1rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                            disabled={item.quantity >= variant.stock}
                            aria-label="Increase quantity"
                            className="text-neutral-700 hover:text-[#04382A] disabled:opacity-40 p-0.5"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={t('cart.remove')}
                          className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-rose-600 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{t('cart.remove')}</span>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-neutral-100 bg-neutral-50/70 px-6 py-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600">{t('cart.subtotal')}</span>
              <span className="font-bold text-base text-neutral-900 tabular-nums">
                {formatPrice(cartTotals.subtotal, language)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/cart');
                }}
                className="rounded-full border border-neutral-300 bg-white py-2.5 text-sm font-semibold text-neutral-900 hover:border-[#04382A] hover:text-[#04382A] transition-colors"
              >
                {t('cart.viewCart')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/checkout');
                }}
                className="rounded-full bg-[#04382A] py-2.5 text-sm font-semibold text-white hover:bg-[#0B4D3B] transition-colors"
              >
                {t('cart.proceedToCheckout')}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
