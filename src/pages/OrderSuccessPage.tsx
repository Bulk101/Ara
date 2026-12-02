import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, PackageCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useStore, OrderRecord } from '../context/StoreContext';
import { formatDate, formatPrice } from '../utils/formatters';

export const OrderSuccessPage: React.FC = () => {
  const { t } = useTranslation();
  const { language, orders } = useStore();
  const location = useLocation();
  const stateOrder = (location.state as { order?: OrderRecord } | null)?.order;
  const order = stateOrder ?? orders[0];

  if (!order) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 sm:px-6 py-20 text-center">
        <PackageCheck className="mx-auto h-12 w-12 text-[#04382A] mb-4" />
        <h1 className="font-display text-2xl font-bold text-neutral-900">
          {t('orderSuccess.title')}
        </h1>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-[#04382A] px-7 py-3 text-sm font-semibold text-white"
        >
          {t('orderSuccess.continueShopping')}
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#04382A]/10 text-[#04382A] mb-4">
          <CheckCircle2 className="h-9 w-9" />
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900">
          {t('orderSuccess.title')}
        </h1>
        <p className="mt-2 text-sm text-neutral-600">{t('orderSuccess.subtitle')}</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl bg-[#F5F5F5] p-5 text-left text-sm">
          <div>
            <p className="text-xs text-neutral-500">{t('orderSuccess.orderNumber')}</p>
            <p className="mt-1 font-display font-bold text-neutral-900 tabular-nums">{order.id}</p>
          </div>
          <div>
            <p className="text-xs text-neutral-500">{t('orderSuccess.estimatedDelivery')}</p>
            <p className="mt-1 font-display font-bold text-[#04382A]">
              {formatDate(order.estimatedDelivery, language)}
            </p>
          </div>
          <div>
            <p className="text-xs text-neutral-500">{t('orderSuccess.paymentMethod')}</p>
            <p className="mt-1 font-display font-bold text-neutral-900">{order.paymentMethod}</p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-neutral-200 p-5 text-left">
          <p className="text-xs font-semibold text-neutral-500 mb-3">
            {t('orderSuccess.shippingTo')}: {order.shippingAddress.fullName} — {order.shippingAddress.address}, {order.shippingAddress.city}
          </p>
          <ul className="divide-y divide-neutral-100 text-sm">
            {order.items.map((item) => (
              <li key={item.key} className="flex items-center justify-between py-2.5">
                <span>
                  {language === 'fr' ? item.nameFr : item.nameEn} ({language === 'fr' ? item.colorFr : item.colorEn}) × {item.quantity}
                </span>
                <span className="font-semibold tabular-nums">
                  {formatPrice(item.unitPrice * item.quantity, language)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t border-neutral-100 flex justify-between font-bold text-base">
            <span>{t('cart.total')}</span>
            <span className="tabular-nums">{formatPrice(order.total, language)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-full bg-[#04382A] px-7 py-3 text-sm font-semibold text-white hover:bg-[#0B4D3B] transition-colors"
          >
            {t('orderSuccess.continueShopping')}
          </Link>
          <Link
            to="/account?tab=orders"
            className="rounded-full border border-neutral-300 px-7 py-3 text-sm font-semibold text-neutral-900 hover:border-[#04382A] transition-colors"
          >
            {t('orderSuccess.viewOrders')}
          </Link>
        </div>
      </div>
    </main>
  );
};
