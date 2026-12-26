import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import idCommon from './id/common.json';
import enCommon from './en/common.json';

const STORAGE_KEY = 'ilead_language';

const getInitialLanguage = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'id';
};

i18n.use(initReactI18next).init({
  resources: {
    id: {
      common: idCommon,
    },
    en: {
      common: enCommon,
    },
  },
  lng: getInitialLanguage(),
  fallbackLng: 'id',
  defaultNS: 'common',
  ns: ['common'],
  interpolation: {
    escapeValue: false,
  },
});

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
  try {
    window.localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // Ignore storage access errors
  }
});

export default i18n;
