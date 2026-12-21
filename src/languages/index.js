import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslation from './locales/en.json';
import viTranslation from './locales/vi.json';
import adminEnTranslation from './locales/admin.en.json';
import adminViTranslation from './locales/admin.vi.json';
import { LANGUAGE } from '../constants';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: { ...enTranslation, ...adminEnTranslation },
      },
      vi: {
        translation: { ...viTranslation, ...adminViTranslation },
      },
    },
    lng: LANGUAGE.VN,
    fallbackLng: [LANGUAGE.EN],
    interpolation: {
      escapeValue: false,
    },
    nsSeparator: ':::',
    keySeparator: '::',
  });

export default i18n;
