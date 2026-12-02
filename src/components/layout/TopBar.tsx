import React, { useState, useRef, useEffect } from 'react';
import { Phone, ChevronDown, Globe, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { STORE_CONFIG, MOCK_LOCATIONS } from '../../config/store';
import { useStore } from '../../context/StoreContext';

export const TopBar: React.FC = () => {
  const { t } = useTranslation();
  const { language, setLanguage, locationId, setLocationId } = useStore();
  const [locOpen, setLocOpen] = useState(false);
  const locRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (locRef.current && !locRef.current.contains(e.target as Node)) {
        setLocOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const currentLoc = MOCK_LOCATIONS.find((l) => l.id === locationId) ?? MOCK_LOCATIONS[0];

  return (
    <div className="bg-[#04382A] text-white text-xs">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 h-9">
        {/* Left: Phone placeholder */}
        <a
          href={`tel:${STORE_CONFIG.phone.replace(/\s+/g, '')}`}
          className="hidden sm:inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 tabular-nums"
        >
          <Phone className="h-3 w-3" aria-hidden="true" />
          <span>{STORE_CONFIG.phone}</span>
        </a>

        {/* Center: Promo message */}
        <div className="flex items-center gap-2 mx-auto sm:mx-0 truncate">
          <span className="text-white/95 truncate">{t('topbar.promo')}</span>
          <span aria-hidden="true" className="text-white/40">|</span>
          <Link
            to="/deals"
            className="font-semibold underline underline-offset-2 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
          >
            {t('topbar.shopNow')}
          </Link>
        </div>

        {/* Right: Language switcher (EN / FR) & Location dropdown */}
        <div className="flex items-center gap-4 shrink-0">
          <div
            className="inline-flex items-center gap-1 rounded-full bg-white/10 p-0.5"
            role="group"
            aria-label={t('topbar.language')}
          >
            <Globe className="h-3 w-3 ml-1.5 text-white/80 hidden md:block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors ${
                language === 'en'
                  ? 'bg-white text-[#04382A]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('fr')}
              className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors ${
                language === 'fr'
                  ? 'bg-white text-[#04382A]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              FR
            </button>
          </div>

          <div className="relative hidden md:block" ref={locRef}>
            <button
              type="button"
              onClick={() => setLocOpen((o) => !o)}
              aria-expanded={locOpen}
              aria-label={t('topbar.location')}
              className="inline-flex items-center gap-1 text-white/90 hover:text-white py-1 transition-colors whitespace-nowrap"
            >
              <MapPin className="h-3 w-3" aria-hidden="true" />
              <span>{currentLoc.label[language]}</span>
              <ChevronDown className="h-3 w-3" aria-hidden="true" />
            </button>

            {locOpen && (
              <div
                className="absolute right-0 top-full mt-1.5 w-44 rounded-xl bg-white py-1.5 text-neutral-800 shadow-lg ring-1 ring-black/5 z-50"
                role="menu"
              >
                {MOCK_LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setLocationId(loc.id);
                      setLocOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs hover:bg-neutral-50 transition-colors ${
                      loc.id === locationId ? 'font-semibold text-[#04382A] bg-[#04382A]/5' : ''
                    }`}
                  >
                    <span>{loc.label[language]}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
