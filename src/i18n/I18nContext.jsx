import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { translations, interpolate } from './translations';

const LANG_STORAGE_KEY = 'scoreboard_night_lang_v1';

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors
  }
  if (typeof navigator !== 'undefined' && navigator.language?.startsWith('ar')) {
    return 'ar';
  }
  return 'en';
}

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }

    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = translations[lang].documentTitle;
  }, [lang]);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const t = useCallback(
    (key, params) => {
      const dict = translations[lang] || translations.en;
      const raw = dict[key] ?? translations.en[key] ?? key;
      return params ? interpolate(raw, params) : raw;
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      isRTL: lang === 'ar',
      setLang,
      toggleLanguage,
      t,
    }),
    [lang, toggleLanguage, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
