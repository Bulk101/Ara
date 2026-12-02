import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { User, Package, MapPin, Heart, Globe, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../context/StoreContext';
import { formatDate, formatPrice } from '../utils/formatters';

type AccountTab = 'profile' | 'orders' | 'addresses' | 'wishlist' | 'preferences';

export const AccountPage: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    language,
    setLanguage,
    user,
    signOut,
    setIsAuthModalOpen,
    orders,
    savedAddress,
    updateSavedAddress,
    wishlist,
  } = useStore();

  const initialTab = (searchParams.get('tab') as AccountTab | null) || 'profile';
  const [activeTab, setActiveTab] = useState<AccountTab>(initialTab);
  const [addressForm, setAddressForm] = useState(savedAddress);

  useEffect(() => {
    const tabParam = searchParams.get('tab') as AccountTab | null;
    if (tabParam) setActiveTab(tabParam);
  }, [searchParams]);

  const switchTab = (tab: AccountTab) => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    updateSavedAddress(addressForm);
  };

  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900">
            {t('account.title')}
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {user ? t('account.welcome', { name: user.name }) : t('account.guest')}
          </p>
        </div>

        {user ? (
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2 text-xs font-semibold text-neutral-800 hover:border-rose-500 hover:text-rose-600 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{t('account.signOut')}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsAuthModalOpen(true)}
            className="rounded-full bg-[#04382A] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0B4D3B] transition-colors"
          >
            {t('account.signIn')}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3 space-y-1.5">
          {(
            [
              { id: 'profile', label: t('account.tabs.profile'), icon: User },
              { id: 'orders', label: `${t('account.tabs.orders')} (${orders.length})`, icon: Package },
              { id: 'addresses', label: t('account.tabs.addresses'), icon: MapPin },
              { id: 'wishlist', label: `${t('account.tabs.wishlist')} (${wishlist.length})`, icon: Heart },
              { id: 'preferences', label: t('account.tabs.preferences'), icon: Globe },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#04382A] text-white'
                    : 'bg-[#F5F5F5] text-neutral-800 hover:bg-neutral-200/70'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Tab Content */}
        <section className="lg:col-span-9 rounded-2xl border border-neutral-200 p-6 sm:p-8">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-neutral-900">
                {t('account.tabs.profile')}
              </h2>
              {user ? (
                <div className="space-y-2 text-sm text-neutral-700">
                  <p>
                    <span className="font-semibold">{t('account.nameLabel')}:</span> {user.name}
                  </p>
                  <p>
                    <span className="font-semibold">{t('account.emailLabel')}:</span> {user.email}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-neutral-600">{t('account.authSubtitle')}</p>
                  <button
                    type="button"
                    onClick={() => setIsAuthModalOpen(true)}
                    className="rounded-full bg-[#04382A] px-6 py-2.5 text-sm font-semibold text-white"
                  >
                    {t('account.signIn')}
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-neutral-900">
                {t('account.tabs.orders')}
              </h2>
              {orders.length === 0 ? (
                <p className="text-sm text-neutral-500">{t('account.noOrders')}</p>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div key={ord.id} className="rounded-2xl border border-neutral-200 p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-display text-sm font-bold text-neutral-900 tabular-nums">
                            {ord.id}
                          </p>
                          <p className="text-xs text-neutral-500">
                            {t('account.orderPlacedOn', {
                              date: formatDate(ord.createdAt, language),
                            })}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-[#04382A]">
                          {t('account.statusProcessing')}
                        </span>
                      </div>
                      <ul className="text-xs text-neutral-700 space-y-1">
                        {ord.items.map((it) => (
                          <li key={it.key} className="flex justify-between">
                            <span>
                              {language === 'fr' ? it.nameFr : it.nameEn} × {it.quantity}
                            </span>
                            <span className="tabular-nums font-medium">
                              {formatPrice(it.unitPrice * it.quantity, language)}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-2 border-t border-neutral-100 flex justify-between text-sm font-bold">
                        <span>{t('cart.total')}</span>
                        <span className="tabular-nums">{formatPrice(ord.total, language)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'addresses' && (
            <form onSubmit={handleSaveAddress} className="space-y-4 max-w-lg">
              <h2 className="font-display text-lg font-bold text-neutral-900">
                {t('account.savedAddresses')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  value={addressForm.fullName}
                  onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                  placeholder={t('checkout.fields.fullName')}
                  className="sm:col-span-2 rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  value={addressForm.address}
                  onChange={(e) => setAddressForm({ ...addressForm, address: e.target.value })}
                  placeholder={t('checkout.fields.address')}
                  className="sm:col-span-2 rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  value={addressForm.city}
                  onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                  placeholder={t('checkout.fields.city')}
                  className="rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  value={addressForm.zipCode}
                  onChange={(e) => setAddressForm({ ...addressForm, zipCode: e.target.value })}
                  placeholder={t('checkout.fields.zipCode')}
                  className="rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#04382A] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0B4D3B]"
              >
                {t('checkout.saveInfo')}
              </button>
            </form>
          )}

          {activeTab === 'wishlist' && (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-neutral-900">
                {t('wishlist.title')}
              </h2>
              <p className="text-sm text-neutral-600">
                {t('wishlist.subtitle', { count: wishlist.length })}
              </p>
              <Link
                to="/wishlist"
                className="inline-block rounded-full bg-[#04382A] px-6 py-2.5 text-xs font-semibold text-white"
              >
                {t('wishlist.browseProducts')}
              </Link>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-neutral-900">
                {t('account.tabs.preferences')}
              </h2>
              <p className="text-sm text-neutral-600">{t('account.languageHint')}</p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold border transition-colors ${
                    language === 'en'
                      ? 'bg-[#04382A] text-white border-[#04382A]'
                      : 'border-neutral-300 text-neutral-800'
                  }`}
                >
                  English (EN)
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('fr')}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold border transition-colors ${
                    language === 'fr'
                      ? 'bg-[#04382A] text-white border-[#04382A]'
                      : 'border-neutral-300 text-neutral-800'
                  }`}
                >
                  Français (FR)
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
