import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Truck,
  RotateCcw,
  Minus,
  Plus,
  Heart,
  X,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { useTranslation, Trans } from 'react-i18next';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice, formatDate } from '../utils/formatters';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { StarRating } from '../components/common/StarRating';
import { ProductVisual } from '../components/common/ProductVisual';
import { ProductCarousel } from '../components/product/ProductCarousel';
import { ProductDetailSkeleton } from '../components/common/Skeletons';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const {
    language,
    addToCart,
    toggleWishlist,
    isWishlisted,
    recentlyViewed,
    recordRecentlyViewed,
    reviews,
    addReview,
    pushToast,
  } = useStore();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.id === id || p.slug === id),
    [id]
  );

  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const [postalInput, setPostalInput] = useState('');
  const [postalResult, setPostalResult] = useState<'idle' | 'valid' | 'invalid'>('idle');
  const [returnModalOpen, setReturnModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Review Form State
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');

  useEffect(() => {
    if (!product) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setSelectedVariantId(product.variants[0].id);
    const defaults: Record<string, string> = {};
    product.optionGroups?.forEach((g) => {
      if (g.values[0]) defaults[g.key] = g.values[0].id;
    });
    setSelectedOptions(defaults);
    setActiveImageIdx(0);
    setQuantity(1);
    setPostalResult('idle');
    recordRecentlyViewed(product.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const timer = window.setTimeout(() => setIsLoading(false), 180);
    return () => window.clearTimeout(timer);
  }, [product, recordRecentlyViewed]);

  if (!product) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-neutral-900">
          {t('product.notFoundTitle')}
        </h1>
        <p className="mt-2 text-sm text-neutral-500">{t('product.notFoundBody')}</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-[#04382A] px-6 py-2.5 text-sm font-semibold text-white"
        >
          {t('pages.backHome')}
        </Link>
      </main>
    );
  }

  if (isLoading) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <ProductDetailSkeleton />
      </main>
    );
  }

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  let unitPrice = activeVariant.price ?? product.price;
  product.optionGroups?.forEach((group) => {
    const chosen = group.values.find((v) => v.id === selectedOptions[group.key]);
    if (chosen?.priceDelta) unitPrice += chosen.priceDelta;
  });

  const monthlyPrice = unitPrice / 5.5;
  const mediaList = activeVariant.media;
  const activeMedia = mediaList[activeImageIdx] ?? mediaList[0];
  const wishlisted = isWishlisted(product.id);

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const totalReviewCount = product.reviewCount + productReviews.length;

  const similarProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.applianceType === product.applianceType)
  ).slice(0, 8);

  const recentlyViewedProducts = recentlyViewed
    .filter((pid) => pid !== product.id)
    .map((pid) => PRODUCTS.find((p) => p.id === pid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 8);

  const handleVariantSelect = (variantId: string) => {
    setSelectedVariantId(variantId);
    setActiveImageIdx(0);
    setQuantity(1);
  };

  const handlePostalCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (postalInput.trim().length >= 3) {
      setPostalResult('valid');
    } else {
      setPostalResult('invalid');
    }
  };

  const handleBuyNow = () => {
    addToCart(product.id, activeVariant.id, quantity, selectedOptions);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    addReview({
      productId: product.id,
      author: revName.trim(),
      rating: revRating,
      title: revTitle.trim() || product.name[language],
      comment: revComment.trim(),
    });
    setRevName('');
    setRevTitle('');
    setRevComment('');
    setRevRating(5);
    pushToast(t('product.reviewSubmitted'));
  };

  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6 pb-12">
      <Breadcrumbs
        items={[
          { label: t('breadcrumbs.home'), to: '/' },
          { label: t('breadcrumbs.appliances'), to: '/' },
          { label: product.subcategory[language], to: `/?category=${product.category}` },
          { label: product.name[language] },
        ]}
      />

      {/* Main Two-Column PDP Layout (matching Attachment 2) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pt-2">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F5F5F5] p-6 sm:p-10">
            <ProductVisual
              media={activeMedia}
              alt={`${product.name[language]} — ${activeVariant.colorName[language]}`}
            />
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={wishlisted ? t('product.removeFromWishlist') : t('product.addToWishlist')}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm hover:scale-105 transition-transform"
            >
              <Heart
                className={`h-5 w-5 ${
                  wishlisted ? 'fill-rose-500 text-rose-500' : 'text-neutral-700'
                }`}
              />
            </button>
          </div>

          {mediaList.length > 1 && (
            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {mediaList.slice(0, 4).map((media, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View thumbnail ${idx + 1}`}
                  className={`aspect-square overflow-hidden rounded-xl bg-[#F5F5F5] p-2 transition-all border-2 ${
                    activeImageIdx === idx
                      ? 'border-[#04382A]'
                      : 'border-transparent hover:border-neutral-300'
                  }`}
                >
                  <ProductVisual media={media} alt={`${product.name[language]} ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-6 flex flex-col">
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 tracking-tight">
            {product.name[language]}
          </h1>
          <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed max-w-md">
            {product.shortDescription[language]}
          </p>

          <div className="mt-3">
            <StarRating rating={product.rating} reviewCount={totalReviewCount} size="md" />
          </div>

          <hr className="my-5 border-neutral-200/80" />

          {/* Price + Monthly Installment */}
          <div>
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <span className="font-display text-2xl sm:text-[28px] font-bold text-neutral-900 tabular-nums">
                {formatPrice(unitPrice, language)}{' '}
                <span className="text-xl sm:text-2xl font-bold">
                  {t('product.orMonthly', { amount: formatPrice(monthlyPrice, language) })}
                </span>
              </span>
              {product.compareAtPrice && product.compareAtPrice > unitPrice && (
                <span className="text-sm text-neutral-400 line-through tabular-nums">
                  {formatPrice(product.compareAtPrice, language)}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-neutral-500">{t('product.financingNote')}</p>
          </div>

          <hr className="my-5 border-neutral-200/80" />

          {/* Color Swatches */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-sm font-bold text-neutral-900">
                {t('product.chooseColor')}
              </h2>
              <span className="text-xs text-neutral-500">
                {activeVariant.colorName[language]}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {product.variants.map((variant) => {
                const isSelected = variant.id === activeVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => handleVariantSelect(variant.id)}
                    aria-label={variant.colorName[language]}
                    aria-pressed={isSelected}
                    className={`relative h-9 w-9 rounded-full transition-transform ${
                      isSelected
                        ? 'ring-2 ring-neutral-900 ring-offset-2 scale-105'
                        : 'ring-1 ring-black/10 hover:scale-105'
                    }`}
                    style={{
                      background: variant.secondaryHex
                        ? `linear-gradient(180deg, ${variant.hex} 50%, ${variant.secondaryHex} 50%)`
                        : variant.hex,
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Generic Variation Options (Size, Storage, Edition) */}
          {product.optionGroups && product.optionGroups.length > 0 && (
            <div className="mt-5 space-y-4">
              {product.optionGroups.map((group) => (
                <div key={group.key}>
                  <p className="font-display text-sm font-bold text-neutral-900 mb-2">
                    {t('product.chooseOption', { label: group.label[language] })}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.values.map((val) => {
                      const active = selectedOptions[group.key] === val.id;
                      return (
                        <button
                          key={val.id}
                          type="button"
                          onClick={() =>
                            setSelectedOptions((prev) => ({ ...prev, [group.key]: val.id }))
                          }
                          className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors ${
                            active
                              ? 'border-[#04382A] bg-[#04382A] text-white'
                              : 'border-neutral-300 bg-white text-neutral-800 hover:border-[#04382A]'
                          }`}
                        >
                          {val.label[language]}
                          {val.priceDelta
                            ? ` (${val.priceDelta > 0 ? '+' : ''}${formatPrice(val.priceDelta, language)})`
                            : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          <hr className="my-5 border-neutral-200/80" />

          {/* Quantity Stepper + Orange Low Stock Notice */}
          <div className="flex flex-wrap items-center gap-5">
            <div className="inline-flex items-center rounded-full bg-[#F5F5F5] px-4 py-2.5 gap-6">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="text-neutral-700 hover:text-[#04382A]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-sm font-bold text-neutral-900 tabular-nums min-w-[1.25rem] text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(activeVariant.stock, q + 1))}
                disabled={quantity >= activeVariant.stock}
                aria-label="Increase quantity"
                className="text-neutral-700 hover:text-[#04382A] disabled:opacity-35"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <div className="text-xs leading-snug text-neutral-700">
              {activeVariant.stock > 0 ? (
                <>
                  <p>
                    <Trans
                      i18nKey="product.onlyLeft"
                      values={{ count: activeVariant.stock }}
                      components={{
                        highlight: <span className="font-bold text-[#E8891D]" />,
                      }}
                    />
                  </p>
                  <p className="text-neutral-500">{t('product.dontMissIt')}</p>
                </>
              ) : (
                <p className="font-semibold text-rose-600">{t('product.outOfStock')}</p>
              )}
            </div>
          </div>

          {/* Primary CTAs: Buy Now & Add to Cart */}
          <div className="mt-6 grid grid-cols-2 gap-3.5 max-w-md">
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={activeVariant.stock === 0}
              className="rounded-full bg-[#04382A] py-3.5 px-6 text-sm font-semibold text-white hover:bg-[#0B4D3B] disabled:opacity-50 transition-colors"
            >
              {t('product.buyNow')}
            </button>
            <button
              type="button"
              onClick={() => addToCart(product.id, activeVariant.id, quantity, selectedOptions)}
              disabled={activeVariant.stock === 0}
              className="rounded-full border border-[#04382A] bg-white py-3.5 px-6 text-sm font-semibold text-[#04382A] hover:bg-[#04382A]/5 disabled:opacity-50 transition-colors"
            >
              {t('product.addToCart')}
            </button>
          </div>

          {/* Delivery & Return Info Box */}
          <div className="mt-7 rounded-2xl border border-neutral-200 divide-y divide-neutral-200 max-w-md">
            <div className="p-4 flex items-start gap-3">
              <Truck className="h-5 w-5 text-[#E8891D] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-neutral-900">{t('product.freeDelivery')}</p>
                <p className="text-xs text-neutral-600 mt-0.5">{t('product.postalPrompt')}</p>
                <form onSubmit={handlePostalCheck} className="mt-2.5 flex items-center gap-2">
                  <input
                    type="text"
                    value={postalInput}
                    onChange={(e) => {
                      setPostalInput(e.target.value);
                      if (postalResult !== 'idle') setPostalResult('idle');
                    }}
                    placeholder={t('product.postalPlaceholder')}
                    aria-label={t('product.postalPlaceholder')}
                    className="w-32 rounded-lg border border-neutral-200 px-2.5 py-1 text-xs focus:border-[#04382A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-800 hover:bg-[#04382A] hover:text-white transition-colors"
                  >
                    {t('product.check')}
                  </button>
                </form>
                {postalResult === 'valid' && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#04382A]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>{t('product.postalAvailable', { code: postalInput.trim() })}</span>
                  </p>
                )}
                {postalResult === 'invalid' && (
                  <p className="mt-1.5 text-xs text-rose-600">{t('product.postalInvalid')}</p>
                )}
              </div>
            </div>

            <div className="p-4 flex items-start gap-3">
              <RotateCcw className="h-5 w-5 text-[#E8891D] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-neutral-900">{t('product.returnDelivery')}</p>
                <p className="text-xs text-neutral-600 mt-0.5">
                  {t('product.returnSummary')}{' '}
                  <button
                    type="button"
                    onClick={() => setReturnModalOpen(true)}
                    className="font-semibold underline underline-offset-2 text-neutral-800 hover:text-[#04382A]"
                  >
                    {t('product.details')}
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs: Description, Specifications, Reviews */}
      <section className="mt-14 pt-8 border-t border-neutral-200">
        <div className="flex flex-wrap items-center gap-6 border-b border-neutral-200" role="tablist">
          {(['description', 'specs', 'reviews'] as const).map((tabKey) => (
            <button
              key={tabKey}
              type="button"
              role="tab"
              aria-selected={activeTab === tabKey}
              onClick={() => setActiveTab(tabKey)}
              className={`pb-3.5 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === tabKey
                  ? 'border-[#04382A] text-[#04382A]'
                  : 'border-transparent text-neutral-500 hover:text-neutral-900'
              }`}
            >
              {tabKey === 'description'
                ? t('product.tabs.description')
                : tabKey === 'specs'
                ? t('product.tabs.specifications')
                : t('product.tabs.reviews', { count: totalReviewCount })}
            </button>
          ))}
        </div>

        <div className="py-7">
          {activeTab === 'description' && (
            <div className="max-w-3xl text-sm sm:text-base text-neutral-700 leading-relaxed space-y-3">
              <p>{product.description[language]}</p>
            </div>
          )}

          {activeTab === 'specs' && (
            <dl className="max-w-2xl divide-y divide-neutral-100 rounded-2xl border border-neutral-200">
              {product.specifications.map((spec, idx) => (
                <div key={idx} className="grid grid-cols-2 px-5 py-3.5 text-sm">
                  <dt className="font-semibold text-neutral-700">{spec.label[language]}</dt>
                  <dd className="text-neutral-900">{spec.value[language]}</dd>
                </div>
              ))}
            </dl>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Rating Breakdown + Write Review Form */}
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-2xl bg-[#F5F5F5] p-6">
                  <div className="flex items-center gap-4">
                    <span className="font-display text-4xl font-extrabold text-neutral-900 tabular-nums">
                      {product.rating.toFixed(1)}
                    </span>
                    <div>
                      <StarRating rating={product.rating} size="md" />
                      <p className="text-xs text-neutral-500 mt-1 tabular-nums">
                        {totalReviewCount} {t('filters.review').toLowerCase()}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 space-y-2">
                    {[
                      { stars: 5, pct: 78 },
                      { stars: 4, pct: 16 },
                      { stars: 3, pct: 4 },
                      { stars: 2, pct: 1 },
                      { stars: 1, pct: 1 },
                    ].map((row) => (
                      <div key={row.stars} className="flex items-center gap-3 text-xs">
                        <span className="w-6 text-neutral-700 font-medium tabular-nums">
                          {row.stars}★
                        </span>
                        <div className="flex-1 h-2 rounded-full bg-neutral-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#16A34A]"
                            style={{ width: `${row.pct}%` }}
                          />
                        </div>
                        <span className="w-8 text-right text-neutral-500 tabular-nums">
                          {row.pct}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={handleReviewSubmit}
                  className="rounded-2xl border border-neutral-200 p-5 space-y-3.5"
                >
                  <h3 className="font-display text-base font-bold text-neutral-900">
                    {t('product.writeReview')}
                  </h3>
                  <input
                    type="text"
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder={t('product.yourName')}
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm focus:border-[#04382A] focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-neutral-700">
                      {t('product.yourRating')}:
                    </span>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setRevRating(num)}
                        aria-label={`${num} stars`}
                      >
                        <Star
                          className={`h-4 w-4 ${
                            num <= revRating
                              ? 'fill-[#16A34A] text-[#16A34A]'
                              : 'fill-neutral-200 text-neutral-200'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={revTitle}
                    onChange={(e) => setRevTitle(e.target.value)}
                    placeholder={t('product.reviewTitle')}
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm focus:border-[#04382A] focus:outline-none"
                  />
                  <textarea
                    required
                    rows={3}
                    value={revComment}
                    onChange={(e) => setRevComment(e.target.value)}
                    placeholder={t('product.reviewComment')}
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm focus:border-[#04382A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#04382A] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0B4D3B] transition-colors"
                  >
                    {t('product.submitReview')}
                  </button>
                </form>
              </div>

              {/* Reviews List */}
              <div className="lg:col-span-7 space-y-4">
                {productReviews.length === 0 ? (
                  <p className="text-sm text-neutral-500">
                    {t('product.reviewComment')}
                  </p>
                ) : (
                  productReviews.map((rev) => (
                    <article
                      key={rev.id}
                      className="rounded-2xl border border-neutral-200 p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <StarRating rating={rev.rating} />
                        <span className="text-xs text-neutral-400">
                          {formatDate(rev.date, language)}
                        </span>
                      </div>
                      <h4 className="font-display text-sm font-bold text-neutral-900">
                        {rev.title}
                      </h4>
                      <p className="text-sm text-neutral-600 leading-relaxed">{rev.comment}</p>
                      <p className="text-xs font-semibold text-neutral-800 pt-1">{rev.author}</p>
                    </article>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Similar Items & Recently Viewed Horizontal Carousels (matching Attachment 1) */}
      <ProductCarousel title={t('product.similarItems')} products={similarProducts} />
      <ProductCarousel title={t('product.recentlyViewed')} products={recentlyViewedProducts} />

      {/* Return Policy Modal */}
      {returnModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setReturnModalOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setReturnModalOpen(false)}
              aria-label={t('nav.close')}
              className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-500 hover:bg-neutral-100"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="font-display text-lg font-bold text-neutral-900">
              {t('product.returnModalTitle')}
            </h3>
            <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
              {t('product.returnModalBody')}
            </p>
            <button
              type="button"
              onClick={() => setReturnModalOpen(false)}
              className="mt-6 w-full rounded-full bg-[#04382A] py-2.5 text-sm font-semibold text-white"
            >
              {t('nav.close')}
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
