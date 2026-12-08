import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Locale, LocalizedText } from '../types';
import { TRANSLATIONS, type UiDictionary } from './translations';

const STORAGE_KEY = 'yt-locale';

function isValidLocale(val: string | null | undefined): val is Locale {
  return val === 'zh' || val === 'en' || val === 'ja';
}

function detectInitialLocale(): Locale {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('lang')?.toLowerCase();
    if (isValidLocale(fromQuery)) {
      return fromQuery;
    }

    const fromStorage = localStorage.getItem(STORAGE_KEY)?.toLowerCase();
    if (isValidLocale(fromStorage)) {
      return fromStorage;
    }

    const browserLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const lang of browserLangs) {
      const lower = (lang || '').toLowerCase();
      if (lower.startsWith('zh')) return 'zh';
      if (lower.startsWith('ja')) return 'ja';
      if (lower.startsWith('en')) return 'en';
    }
  } catch {
    // Fallback safely to English
  }
  return 'en';
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: UiDictionary;
  pick: (text: LocalizedText) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectInitialLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore storage/history restrictions
    }
  }, []);

  useEffect(() => {
    const htmlLang = locale === 'zh' ? 'zh-CN' : locale === 'ja' ? 'ja' : 'en';
    document.documentElement.lang = htmlLang;
    document.title = TRANSLATIONS[locale].metaTitle;
  }, [locale]);

  const pick = useCallback((text: LocalizedText) => text[locale], [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t: TRANSLATIONS[locale], pick }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used within LocaleProvider');
  }
  return ctx;
}
