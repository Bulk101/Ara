import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CreditCard, ShieldCheck } from 'lucide-react';
import { useStore, DeliveryAddress } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../utils/formatters';
import { ProductVisual } from '../components/common/ProductVisual';

type PaymentMethod = 'cod' | 'araCard' | 'paypal' | 'card';

export const CheckoutPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    language,
    cart,
    cartTotals,
    promoCode,
    applyPromoCode,
    savedAddress,
    placeOrder,
  } = useStore();

  const [address, setAddress] = useState<DeliveryAddress>(savedAddress);
  const [editingInfo, setEditingInfo] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState(false);

  // Card UI fields (UI validation only)
  const [cardEmail, setCardEmail] = useState(savedAddress.email);
  const [cardHolder, setCardHolder] = useState(savedAddress.fullName);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (cart.length === 0) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-neutral-900">
          {t('checkout.title')}
        </h1>
        <p className="mt-2 text-sm text-neutral-500">{t('checkout.emptyCartNotice')}</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-[#04382A] px-7 py-3 text-sm font-semibold text-white hover:bg-[#0B4D3B]"
        >
          {t('cart.continueShopping')}
        </Link>
      </main>
    );
  }

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = applyPromoCode(couponInput);
    setCouponError(!ok);
    if (ok) setCouponInput('');
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!address.fullName.trim()) nextErrors.fullName = t('checkout.validation.required');
    if (!address.address.trim()) nextErrors.address = t('checkout.validation.required');
    if (!address.city.trim()) nextErrors.city = t('checkout.validation.required');
    if (!address.zipCode.trim()) nextErrors.zipCode = t('checkout.validation.required');
    if (address.mobile.trim().length < 6) nextErrors.mobile = t('checkout.validation.phone');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email.trim())) {
      nextErrors.email = t('checkout.validation.email');
    }

    if (paymentMethod === 'card') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cardEmail.trim())) {
        nextErrors.cardEmail = t('checkout.validation.email');
      }
      if (!cardHolder.trim()) {
        nextErrors.cardHolder = t('checkout.validation.required');
      }
      const digits = cardNumber.replace(/\s+/g, '');
      if (!/^\d{13,19}$/.test(digits)) {
        nextErrors.cardNumber = t('checkout.validation.cardNumber');
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry.trim())) {
        nextErrors.cardExpiry = t('checkout.validation.expiry');
      }
      if (!/^\d{3,4}$/.test(cardCvv.trim())) {
        nextErrors.cardCvv = t('checkout.validation.cvv');
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).some((k) => ['fullName', 'address', 'city', 'zipCode', 'mobile', 'email'].includes(k))) {
      setEditingInfo(true);
    }
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const methodLabels: Record<PaymentMethod, string> = {
      cod: t('checkout.paymentMethods.cod'),
      araCard: t('checkout.paymentMethods.araCard'),
      paypal: t('checkout.paymentMethods.paypal'),
      card: t('checkout.paymentMethods.card'),
    };

    const order = placeOrder({
      address,
      paymentMethod: methodLabels[paymentMethod],
    });
    navigate('/order-success', { state: { order } });
  };

  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6 py-8 sm:py-10">
      <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900 mb-7">
        {t('checkout.title')}
      </h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8" noValidate>
        {/* Left Column: Review Item & Shipping + Delivery Information */}
        <div className="lg:col-span-7 space-y-6">
          {/* Review Item And Shipping */}
          <section className="rounded-2xl border border-neutral-200 p-6">
            <h2 className="font-display text-lg font-bold text-neutral-900 mb-5">
              {t('checkout.reviewSection')}
            </h2>
            <div className="divide-y divide-neutral-100">
              {cart.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                const variant =
                  product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];

                return (
                  <div key={item.key} className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="h-20 w-20 shrink-0 rounded-xl bg-[#F5F5F5] p-2 overflow-hidden">
                        <ProductVisual media={variant.media[0]} alt={product.name[language]} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-base font-bold text-neutral-900 truncate">
                          {product.name[language]}
                        </p>
                        <p className="text-xs text-neutral-500 mt-1">
                          {t('filters.color')}: {variant.colorName[language]}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-display text-sm font-bold text-neutral-900 tabular-nums">
                        {formatPrice(item.unitPrice * item.quantity, language)}
                      </p>
                      <p className="text-xs text-neutral-500 mt-1 tabular-nums">
                        {t('cart.qty')}: {String(item.quantity).padStart(2, '0')}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Delivery Information */}
          <section className="rounded-2xl border border-neutral-200 p-6">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="font-display text-lg font-bold text-neutral-900">
                {t('checkout.deliveryInfo')}
              </h2>
              <button
                type="button"
                onClick={() => setEditingInfo((v) => !v)}
                className="rounded-full bg-[#F5F5F5] px-4 py-1.5 text-xs font-semibold text-neutral-800 hover:bg-neutral-200 transition-colors"
              >
                {editingInfo ? t('checkout.saveInfo') : t('checkout.editInfo')}
              </button>
            </div>

            {!editingInfo ? (
              <dl className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-y-2.5 gap-x-4 text-sm">
                <dt className="font-semibold text-neutral-700">{t('checkout.fields.fullName')}</dt>
                <dd className="text-neutral-600">{address.fullName}</dd>

                <dt className="font-semibold text-neutral-700">{t('checkout.fields.address')}</dt>
                <dd className="text-neutral-600">{address.address}</dd>

                <dt className="font-semibold text-neutral-700">{t('checkout.fields.city')}</dt>
                <dd className="text-neutral-600">{address.city}</dd>

                <dt className="font-semibold text-neutral-700">{t('checkout.fields.zipCode')}</dt>
                <dd className="text-neutral-600 tabular-nums">{address.zipCode}</dd>

                <dt className="font-semibold text-neutral-700">{t('checkout.fields.mobile')}</dt>
                <dd className="text-neutral-600 tabular-nums">{address.mobile}</dd>

                <dt className="font-semibold text-neutral-700">{t('checkout.fields.email')}</dt>
                <dd className="text-neutral-600">{address.email}</dd>
              </dl>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t('checkout.fields.fullName')}
                  </label>
                  <input
                    type="text"
                    value={address.fullName}
                    onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#04382A] focus:outline-none"
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t('checkout.fields.address')}
                  </label>
                  <input
                    type="text"
                    value={address.address}
                    onChange={(e) => setAddress({ ...address, address: e.target.value })}
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#04382A] focus:outline-none"
                  />
                  {errors.address && <p className="mt-1 text-xs text-rose-600">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t('checkout.fields.city')}
                  </label>
                  <input
                    type="text"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#04382A] focus:outline-none"
                  />
                  {errors.city && <p className="mt-1 text-xs text-rose-600">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t('checkout.fields.zipCode')}
                  </label>
                  <input
                    type="text"
                    value={address.zipCode}
                    onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#04382A] focus:outline-none"
                  />
                  {errors.zipCode && <p className="mt-1 text-xs text-rose-600">{errors.zipCode}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t('checkout.fields.mobile')}
                  </label>
                  <input
                    type="tel"
                    value={address.mobile}
                    onChange={(e) => setAddress({ ...address, mobile: e.target.value })}
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#04382A] focus:outline-none"
                  />
                  {errors.mobile && <p className="mt-1 text-xs text-rose-600">{errors.mobile}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t('checkout.fields.email')}
                  </label>
                  <input
                    type="email"
                    value={address.email}
                    onChange={(e) => setAddress({ ...address, email: e.target.value })}
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#04382A] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Order Summary + Payment Details */}
        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-neutral-200 p-6 space-y-6">
            <h2 className="font-display text-xl font-bold text-neutral-900">
              {t('checkout.orderSummary')}
            </h2>

            {/* Coupon Code Bar */}
            <div>
              <div className="flex items-center gap-2 rounded-full bg-[#F5F5F5] p-1.5 pl-4">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value);
                    if (couponError) setCouponError(false);
                  }}
                  placeholder={t('cart.promoPlaceholder')}
                  className="flex-1 bg-transparent text-xs text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="rounded-full bg-[#04382A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B4D3B] transition-colors whitespace-nowrap"
                >
                  {t('cart.applyCoupon')}
                </button>
              </div>
              {couponError && <p className="mt-1.5 text-xs text-rose-600">{t('cart.couponInvalid')}</p>}
              {promoCode && (
                <p className="mt-1.5 text-xs font-medium text-[#04382A]">
                  {t('cart.couponApplied', { code: promoCode.code })}
                </p>
              )}
            </div>

            {/* Payment Details */}
            <div className="space-y-3 border-t border-neutral-100 pt-5">
              <h3 className="font-display text-sm font-bold text-neutral-900">
                {t('checkout.paymentDetails')}
              </h3>

              <div className="space-y-2.5 text-sm">
                {(
                  [
                    { id: 'cod', label: t('checkout.paymentMethods.cod') },
                    { id: 'araCard', label: t('checkout.paymentMethods.araCard') },
                    { id: 'paypal', label: t('checkout.paymentMethods.paypal') },
                    { id: 'card', label: t('checkout.paymentMethods.card') },
                  ] as const
                ).map((method) => (
                  <label
                    key={method.id}
                    className="flex items-center gap-3 cursor-pointer py-1"
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id)}
                      className="h-4 w-4 accent-[#04382A]"
                    />
                    <span className="font-medium text-neutral-800">{method.label}</span>
                  </label>
                ))}
              </div>

              {/* Card Brand Logos & Card Inputs (shown when Credit or Debit Card selected) */}
              {paymentMethod === 'card' && (
                <div className="mt-4 space-y-3.5 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#FF9900]/15 px-2.5 py-1 text-[11px] font-bold text-neutral-800">
                      ARA Pay
                    </span>
                    <span className="rounded bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-600">
                      Mastercard
                    </span>
                    <span className="rounded bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700">
                      VISA
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      {t('checkout.cardFields.email')}
                    </label>
                    <input
                      type="email"
                      value={cardEmail}
                      onChange={(e) => setCardEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#04382A] focus:outline-none"
                    />
                    {errors.cardEmail && (
                      <p className="mt-1 text-xs text-rose-600">{errors.cardEmail}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      {t('checkout.cardFields.holderName')}
                    </label>
                    <input
                      type="text"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      placeholder="Wade Warren"
                      className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#04382A] focus:outline-none"
                    />
                    {errors.cardHolder && (
                      <p className="mt-1 text-xs text-rose-600">{errors.cardHolder}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      {t('checkout.cardFields.cardNumber')}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="0000 0000 0000 0000"
                        className="w-full rounded-xl border border-neutral-200 pl-3.5 pr-10 py-2.5 text-sm tabular-nums focus:border-[#04382A] focus:outline-none"
                      />
                      <CreditCard className="h-4 w-4 text-neutral-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                    {errors.cardNumber && (
                      <p className="mt-1 text-xs text-rose-600">{errors.cardNumber}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        {t('checkout.cardFields.expiry')}
                      </label>
                      <input
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm tabular-nums focus:border-[#04382A] focus:outline-none"
                      />
                      {errors.cardExpiry && (
                        <p className="mt-1 text-xs text-rose-600">{errors.cardExpiry}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        {t('checkout.cardFields.cvv')}
                      </label>
                      <input
                        type="password"
                        inputMode="numeric"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="•••"
                        className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm tabular-nums focus:border-[#04382A] focus:outline-none"
                      />
                      {errors.cardCvv && (
                        <p className="mt-1 text-xs text-rose-600">{errors.cardCvv}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Totals Breakdown */}
            <div className="space-y-2 border-t border-neutral-100 pt-4 text-sm">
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
              type="submit"
              className="w-full rounded-full bg-[#04382A] py-3.5 text-sm font-semibold text-white hover:bg-[#0B4D3B] transition-colors flex items-center justify-center gap-2"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{t('checkout.placeOrder')}</span>
            </button>
          </div>
        </aside>
      </form>
    </main>
  );
};
