import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  User,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
  Heart,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Logo } from '../common/Logo';
import { ProductVisual } from '../common/ProductVisual';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';

export const Header: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    language,
    cartCount,
    wishlist,
    setIsCartDrawerOpen,
    user,
    setIsAuthModalOpen,
  } = useStore();

  const [catOpen, setCatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const catRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (catRef.current && !catRef.current.contains(e.target as Node)) {
        setCatOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCatOpen(false);
        setSearchFocused(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) => {
      const name = p.name[language].toLowerCase();
      const desc = p.shortDescription[language].toLowerCase();
      const tags = p.tags.join(' ').toLowerCase();
      return name.includes(q) || desc.includes(q) || tags.includes(q);
    }).slice(0, 5);
  }, [searchQuery, language]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchFocused(false);
    setMobileSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-100">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 lg:gap-6 px-4 sm:px-6 h-16 sm:h-[72px]">
        {/* Mobile Hamburger + Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label={t('nav.menu')}
            className="inline-flex lg:hidden items-center justify-center rounded-lg p-2 text-neutral-700 hover:bg-neutral-100 transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-neutral-800" aria-label="Main">
          <div className="relative" ref={catRef}>
            <button
              type="button"
              onClick={() => setCatOpen((o) => !o)}
              aria-expanded={catOpen}
              className="inline-flex items-center gap-1 py-2 hover:text-[#04382A] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t('nav.categories')}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${catOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {catOpen && (
              <div className="absolute left-0 top-full mt-2 w-[360px] rounded-2xl bg-white p-4 shadow-xl ring-1 ring-black/8 z-50">
                <p className="mb-3 text-xs font-semibold text-neutral-500 px-1">
                  {t('home.popularCategories')}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/?category=${cat.id}`}
                      onClick={() => setCatOpen(false)}
                      className="flex items-center gap-3 rounded-xl p-2 hover:bg-[#F5F5F5] transition-colors"
                    >
                      <div className="h-11 w-11 shrink-0 rounded-lg bg-[#F5F5F5] p-1 overflow-hidden">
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
                        <p className="text-sm font-semibold text-neutral-900 truncate">
                          {cat.name[language]}
                        </p>
                        <p className="text-[11px] text-neutral-500 truncate">
                          {t('home.itemsAvailable', { count: cat.itemCount })}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/deals"
            className="hover:text-[#04382A] transition-colors whitespace-nowrap shrink-0"
          >
            {t('nav.deals')}
          </Link>
          <Link
            to="/whats-new"
            className="hover:text-[#04382A] transition-colors whitespace-nowrap shrink-0"
          >
            {t('nav.whatsNew')}
          </Link>
          <Link
            to="/delivery"
            className="hover:text-[#04382A] transition-colors whitespace-nowrap shrink-0"
          >
            {t('nav.delivery')}
          </Link>
        </nav>

        {/* Desktop Search Bar with live suggestions */}
        <div className="relative hidden md:block flex-1 max-w-sm" ref={searchRef}>
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              onFocus={() => setSearchFocused(true)}
              placeholder={t('nav.searchPlaceholder')}
              aria-label={t('nav.searchPlaceholder')}
              className="w-full rounded-full bg-[#F5F5F5] py-2 pl-4 pr-10 text-sm text-neutral-900 placeholder:text-neutral-500 border border-transparent focus:border-[#04382A]/30 focus:bg-white focus:outline-none transition-colors"
            />
            <button
              type="submit"
              aria-label={t('nav.searchPlaceholder')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-600 hover:text-[#04382A]"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-black/8 z-50">
              {suggestions.length === 0 ? (
                <p className="px-3 py-4 text-center text-xs text-neutral-500">
                  {t('nav.noSuggestions')}
                </p>
              ) : (
                <>
                  <ul className="divide-y divide-neutral-100">
                    {suggestions.map((item) => (
                      <li key={item.id}>
                        <Link
                          to={`/product/${item.id}`}
                          onClick={() => {
                            setSearchFocused(false);
                            setSearchQuery('');
                          }}
                          className="flex items-center gap-3 rounded-xl p-2 hover:bg-neutral-50 transition-colors"
                        >
                          <div className="h-10 w-10 shrink-0 rounded-lg bg-[#F5F5F5] p-1 overflow-hidden">
                            <ProductVisual
                              media={item.variants[0].media[0]}
                              alt={item.name[language]}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-neutral-900 truncate">
                              {item.name[language]}
                            </p>
                            <p className="text-xs text-neutral-500 truncate">
                              {item.shortDescription[language]}
                            </p>
                          </div>
                          <span className="text-xs font-semibold text-[#04382A] tabular-nums shrink-0">
                            {formatPrice(item.price, language)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="mt-1 w-full rounded-xl bg-[#F5F5F5] py-2 text-xs font-semibold text-[#04382A] hover:bg-[#04382A] hover:text-white transition-colors"
                  >
                    {t('nav.searchAll', { query: searchQuery.trim() })}
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Right Actions: Mobile search toggle, Wishlist, Account, Cart */}
        <div className="flex items-center gap-2 sm:gap-5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((o) => !o)}
            aria-label={t('nav.searchPlaceholder')}
            className="inline-flex md:hidden items-center justify-center rounded-full p-2 text-neutral-700 hover:bg-neutral-100"
          >
            <Search className="h-5 w-5" />
          </button>

          <Link
            to="/wishlist"
            aria-label={t('nav.wishlist')}
            className="relative inline-flex items-center gap-1.5 text-sm font-medium text-neutral-800 hover:text-[#04382A] transition-colors p-1.5 sm:p-0"
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E8891D] px-1 text-[10px] font-bold text-white tabular-nums">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => (user ? navigate('/account') : setIsAuthModalOpen(true))}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-800 hover:text-[#04382A] transition-colors whitespace-nowrap shrink-0 p-1.5 sm:p-0"
            aria-label={t('nav.account')}
          >
            <User className="h-5 w-5" />
            <span className="hidden sm:inline truncate max-w-[90px]">
              {user ? user.name.split(' ')[0] : t('nav.account')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(true)}
            className="relative inline-flex items-center gap-1.5 text-sm font-medium text-neutral-800 hover:text-[#04382A] transition-colors whitespace-nowrap shrink-0 p-1.5 sm:p-0"
            aria-label={t('nav.cart')}
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="hidden sm:inline">{t('nav.cart')}</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#04382A] px-1.5 text-[11px] font-bold text-white tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile collapsible search */}
      {mobileSearchOpen && (
        <div className="border-t border-neutral-100 bg-white px-4 py-3 md:hidden">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('nav.searchPlaceholder')}
              className="w-full rounded-full bg-[#F5F5F5] py-2.5 pl-4 pr-10 text-sm text-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#04382A]/30"
            />
            <button
              type="submit"
              aria-label={t('nav.searchPlaceholder')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-600"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile slide-in navigation drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-white h-full shadow-2xl p-5 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <Logo />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={t('nav.close')}
                className="rounded-lg p-1.5 text-neutral-600 hover:bg-neutral-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-5 flex flex-col gap-1">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-neutral-100"
              >
                {t('breadcrumbs.home')}
              </Link>
              <Link
                to="/deals"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
              >
                {t('nav.deals')}
              </Link>
              <Link
                to="/whats-new"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
              >
                {t('nav.whatsNew')}
              </Link>
              <Link
                to="/delivery"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
              >
                {t('nav.delivery')}
              </Link>
              <Link
                to="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
              >
                {t('nav.wishlist')} ({wishlist.length})
              </Link>
              <Link
                to="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
              >
                {t('nav.account')}
              </Link>
            </nav>

            <div className="mt-6 pt-5 border-t border-neutral-100">
              <p className="px-3 mb-2 text-xs font-semibold text-neutral-500">
                {t('nav.categories')}
              </p>
              <div className="flex flex-col gap-1">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/?category=${cat.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                  >
                    {cat.name[language]}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
};
