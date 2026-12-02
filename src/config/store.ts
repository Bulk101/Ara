export type CurrencyCode = 'USD' | 'EUR' | 'XOF';

export interface StoreConfig {
  storeName: string;
  phone: string;
  supportEmail: string;
  currency: CurrencyCode;
  /** Exchange multiplier relative to base USD prices in mock data */
  currencyRates: Record<CurrencyCode, number>;
  freeShippingThreshold: number;
  standardShippingFee: number;
  taxRate: number;
}

/**
 * Central store configuration.
 * Change `currency` here to 'EUR' or 'XOF' to switch prices across the entire storefront.
 */
export const STORE_CONFIG: StoreConfig = {
  storeName: 'ARA',
  phone: '+000 000 000 000',
  supportEmail: 'hello@ara-store.example',
  currency: 'XOF',
  currencyRates: {
    USD: 1,
    EUR: 0.92,
    XOF: 600,
  },
  freeShippingThreshold: 120,
  standardShippingFee: 12,
  taxRate: 0.08,
};

export interface PromoCodeRule {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  label: { en: string; fr: string };
}

export const PROMO_CODES: PromoCodeRule[] = [
  {
    code: 'ARA10',
    type: 'percent',
    value: 10,
    label: { en: '10% off your order', fr: '10 % de réduction sur votre commande' },
  },
  {
    code: 'WELCOME15',
    type: 'percent',
    value: 15,
    label: { en: '15% welcome discount', fr: '15 % de remise de bienvenue' },
  },
  {
    code: 'SOUND25',
    type: 'fixed',
    value: 25,
    label: { en: '15,000 FCFA off audio gear', fr: '15 000 FCFA de réduction audio' },
  },
];

export const MOCK_LOCATIONS = [
  { id: 'us', label: { en: 'United States', fr: 'États-Unis' }, zipExample: '10001' },
  { id: 'fr', label: { en: 'France', fr: 'France' }, zipExample: '75001' },
  { id: 'ca', label: { en: 'Canada', fr: 'Canada' }, zipExample: 'H2X 1Y4' },
  { id: 'ci', label: { en: "Côte d'Ivoire", fr: "Côte d'Ivoire" }, zipExample: '00225' },
  { id: 'uk', label: { en: 'United Kingdom', fr: 'Royaume-Uni' }, zipExample: 'SW1A 1AA' },
];
