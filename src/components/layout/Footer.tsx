import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Logo } from '../common/Logo';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <footer className="bg-[#04382A] text-white mt-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" />
            <p className="text-sm text-white/80 leading-relaxed max-w-xs">
              {t('footer.about')}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {['IG', 'YT', 'X', 'LI'].map((social) => (
                <a
                  key={social}
                  href={`#${social.toLowerCase()}`}
                  onClick={(e) => e.preventDefault()}
                  aria-label={social}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white hover:bg-white hover:text-[#04382A] transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">{t('footer.shopHeading')}</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/?category=cooling" className="hover:text-white transition-colors">
                  {t('footer.links.fridges')}
                </Link>
              </li>
              <li>
                <Link to="/?type=tv-audio" className="hover:text-white transition-colors">
                  {t('footer.links.tvAudio')}
                </Link>
              </li>
              <li>
                <Link to="/deals" className="hover:text-white transition-colors">
                  {t('footer.links.deals')}
                </Link>
              </li>
              <li>
                <Link to="/whats-new" className="hover:text-white transition-colors">
                  {t('footer.links.whatsNew')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">{t('footer.helpHeading')}</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/delivery" className="hover:text-white transition-colors">
                  {t('footer.links.delivery')}
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  {t('footer.links.cart')}
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors">
                  {t('footer.links.wishlist')}
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-white transition-colors">
                  {t('footer.links.account')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-white">{t('footer.newsletterHeading')}</h3>
            <p className="text-sm text-white/75">{t('footer.newsletterBody')}</p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 pt-1" noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder={t('footer.newsletterPlaceholder')}
                aria-label={t('footer.newsletterPlaceholder')}
                className="flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/55 border border-white/15 focus:border-white focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#04382A] hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
              >
                {t('footer.newsletterButton')}
              </button>
            </form>
            {status === 'success' && (
              <p className="text-xs text-emerald-300" role="status">
                {t('footer.newsletterSuccess')}
              </p>
            )}
            {status === 'error' && (
              <p className="text-xs text-amber-300" role="alert">
                {t('footer.newsletterInvalid')}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Payment Badges */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/75">
            {t('footer.copyright', { year: new Date().getFullYear() })}
          </p>
          <div className="flex items-center gap-2 text-[11px] font-semibold text-white/90">
            <span className="rounded bg-white/15 px-2.5 py-1">VISA</span>
            <span className="rounded bg-white/15 px-2.5 py-1">Mastercard</span>
            <span className="rounded bg-white/15 px-2.5 py-1">PayPal</span>
            <span className="rounded bg-white/15 px-2.5 py-1">ARA Card</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
