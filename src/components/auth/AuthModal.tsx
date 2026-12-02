import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../context/StoreContext';

export const AuthModal: React.FC = () => {
  const { t } = useTranslation();
  const { isAuthModalOpen, setIsAuthModalOpen, signIn } = useStore();
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || password.trim().length < 2) {
      setError(t('checkout.validation.email'));
      return;
    }
    setError('');
    signIn(mode === 'register' ? name : '', email.trim());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-black/45"
        onClick={() => setIsAuthModalOpen(false)}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={() => setIsAuthModalOpen(false)}
          aria-label={t('nav.close')}
          className="absolute right-4 top-4 rounded-full p-2 text-neutral-500 hover:bg-neutral-100"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="font-display text-2xl font-bold text-neutral-900">
          {mode === 'signin' ? t('account.authTitleSignIn') : t('account.authTitleRegister')}
        </h2>
        <p className="mt-1.5 text-xs text-neutral-500">{t('account.authSubtitle')}</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                {t('account.nameLabel')}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#04382A] focus:outline-none"
                placeholder="Claire Laurent"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              {t('account.emailLabel')}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#04382A] focus:outline-none"
              placeholder="claire@example.com"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              {t('account.passwordLabel')}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#04382A] focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-xs text-rose-600">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-full bg-[#04382A] py-3 text-sm font-semibold text-white hover:bg-[#0B4D3B] transition-colors"
          >
            {mode === 'signin' ? t('account.signIn') : t('account.register')}
          </button>
        </form>

        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'signin' ? 'register' : 'signin');
              setError('');
            }}
            className="text-xs font-semibold text-[#04382A] hover:underline"
          >
            {mode === 'signin' ? t('account.switchToRegister') : t('account.switchToSignIn')}
          </button>
        </div>
      </div>
    </div>
  );
};
