import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import fr from './fr.json';

const savedLanguage =
  typeof window !== 'undefined' ? window.localStorage.getItem('ara_language') : null;
const initialLang = savedLanguage === 'fr' ? 'fr' : 'en';

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLang;
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fr: { translation: fr },
  },
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
