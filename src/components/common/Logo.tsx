import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  const isLight = variant === 'light';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-lg ${className}`}
      aria-label="ARA Home"
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#01293B] transition-transform duration-150 hover:scale-[1.03] ${
          isLight ? 'ring-1 ring-white/20' : 'shadow-sm'
        }`}
      >
        <img
          src="/assets/aistudio/WhatsApp_Image_2026-12-01_at_17.51.24_2c10ee64.jpeg"
          alt="ARA"
          className="h-full w-full object-cover object-center"
        />
      </span>
      <span
        className={`font-display text-xl font-extrabold tracking-tight ${
          isLight ? 'text-white' : 'text-[#04382A]'
        }`}
      >
        ARA
      </span>
    </Link>
  );
};
