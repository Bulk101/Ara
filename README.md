# ARA Storefront (Front-End Only)

Bilingual (English / French) e-commerce storefront UI built with React, TypeScript, Tailwind CSS v4, React Router v6, and `react-i18next`. All catalog data is local and all user state (cart, wishlist, language, recently viewed, orders, profile) persists in `localStorage`.

## Run Locally

```bash
npm install
npm run dev
```

## Customization Guide

### 1. Replace the Placeholder Logo
Edit `/src/components/common/Logo.tsx`. Swap the square `"ARA"` mark inside the `<Link>` with your SVG or image asset (e.g. `<img src="/assets/ara-logo.svg" alt="ARA" className="h-8 w-auto" />`).

### 2. Replace Product Images
Flagship photos are stored in `/src/assets/images/` and referenced in `/src/data/products.ts`. To replace any product image or add real photography for additional colorways, update the item's `variants[].media` entries to `{ kind: 'photo', src: '/your-image.jpg' }`.

### 3. Add a New Product
Append a new `Product` object to `PRODUCTS` in `/src/data/products.ts` with localized `en` and `fr` strings for `name`, `shortDescription`, `description`, `specifications`, and `variants`.

### 4. Add a New Language
1. Duplicate `/src/locales/en.json` to `/src/locales/<lang>.json` and translate the keys.
2. Register the resource in `/src/locales/i18n.ts`.
3. Add the language button to `/src/components/layout/TopBar.tsx` and `/src/pages/AccountPage.tsx`.

### 5. Change Brand Colors & Currency
- **Brand Colors**: Edit the `@theme` CSS tokens at the top of `/src/index.css` (`--color-primary`, `--color-accent`, `--color-hero-bg`, `--color-tile-bg`).
- **Currency & Shipping**: Edit `STORE_CONFIG.currency` (`'USD' | 'EUR' | 'XOF'`), `freeShippingThreshold`, and `PROMO_CODES` in `/src/config/store.ts`.
