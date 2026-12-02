import { STORE_CONFIG, type CurrencyCode } from '../config/store';

export type SupportedLang = 'en' | 'fr';

export function convertCurrency(amountUsd: number, currency: CurrencyCode = STORE_CONFIG.currency): number {
  const rate = STORE_CONFIG.currencyRates[currency] ?? 1;
  return amountUsd * rate;
}

export function formatPrice(
  amountUsd: number,
  lang: SupportedLang = 'en',
  currency: CurrencyCode = STORE_CONFIG.currency
): string {
  const converted = convertCurrency(amountUsd, currency);
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US';
  if (currency === 'XOF') {
    const formatted = new Intl.NumberFormat(locale, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.round(converted));
    return `${formatted} FCFA`;
  }
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(converted);
}

/**
 * Splits a price into symbol, integer part, and decimal part so cards can render
 * crisp currency formatting across USD, EUR, and FCFA.
 */
export function splitPriceParts(
  amountUsd: number,
  lang: SupportedLang = 'en',
  currency: CurrencyCode = STORE_CONFIG.currency
): { symbol: string; whole: string; fraction: string; symbolPosition: 'before' | 'after' } {
  const converted = convertCurrency(amountUsd, currency);
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US';
  if (currency === 'XOF') {
    const whole = new Intl.NumberFormat(locale, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.round(converted));
    return { symbol: 'FCFA', whole, fraction: '', symbolPosition: 'after' };
  }
  const parts = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).formatToParts(converted);

  const symbol = parts.find((p) => p.type === 'currency')?.value ?? '$';
  const whole = parts
    .filter((p) => p.type === 'integer' || p.type === 'group')
    .map((p) => p.value)
    .join('');
  const fraction = parts.find((p) => p.type === 'fraction')?.value ?? '';

  return { symbol, whole, fraction, symbolPosition: 'before' };
}

export function formatNumber(value: number, lang: SupportedLang = 'en'): string {
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US';
  return new Intl.NumberFormat(locale).format(value);
}

export function formatDate(date: Date | string, lang: SupportedLang = 'en'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US';
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d);
}
