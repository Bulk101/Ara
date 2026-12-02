import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const HeroBanner: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-5">
      <div className="relative overflow-hidden rounded-2xl bg-[#FBF0E4] min-h-[290px] sm:min-h-[340px] flex items-center">
        {/* Right-side Appliance Showcase — bold, vivid contrast without scrim washout */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[58%] flex items-center justify-end gap-3 sm:gap-6 pr-4 sm:pr-10 select-none"
          aria-hidden="true"
        >
          <img
            src="/assets/aistudio/microwave_62788f4f.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="hidden lg:block h-44 w-auto object-contain mix-blend-multiply contrast-110 drop-shadow-[0_10px_18px_rgba(4,56,42,0.14)] self-end pb-6"
          />
          <img
            src="/assets/aistudio/fridge_97a8550f.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="h-[88%] w-auto object-contain mix-blend-multiply contrast-110 saturate-110 drop-shadow-[0_14px_22px_rgba(4,56,42,0.16)]"
          />
          <img
            src="/assets/aistudio/tv_607e597c.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="hidden sm:block h-[70%] w-auto object-contain mix-blend-multiply contrast-110 saturate-115 drop-shadow-[0_14px_22px_rgba(4,56,42,0.18)]"
          />
          <img
            src="/assets/aistudio/air-condition_4c0c601a.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="h-[86%] w-auto object-contain mix-blend-multiply contrast-110 drop-shadow-[0_14px_22px_rgba(4,56,42,0.16)]"
          />
        </div>

        {/* Left-only peach gradient scrim keeping headline sharp while leaving right appliances bold */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-[60%] bg-gradient-to-r from-[#FBF0E4] via-[#FBF0E4]/95 via-65% to-transparent"
          aria-hidden="true"
        />

        {/* Foreground Headline & CTA */}
        <div className="relative z-10 px-6 sm:px-12 lg:px-16 py-10 sm:py-14 max-w-xl">
          <h1
            className="font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] text-[#04382A]"
            style={{ textWrap: 'balance' }}
          >
            {t('hero.headline')}
          </h1>
          <div className="mt-6">
            <Link
              to="/deals"
              className="inline-flex items-center justify-center rounded-full bg-[#04382A] px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#0B4D3B] transition-colors"
            >
              {t('hero.cta')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
