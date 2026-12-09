'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { getContent, type Locale } from '@/src/locales';

type Theme = 'light' | 'dark';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  theme: Theme;
  toggleTheme: () => void;
  content: ReturnType<typeof getContent>;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const LOCALE_KEY = 'doctor-locale';
const LOCALE_EVENT = 'doctor-locale-change';
const THEME_KEY = 'doctor-theme';
const THEME_EVENT = 'doctor-theme-change';
let volatileLocale: Locale = 'en';
let volatileTheme: Theme = 'light';

function createSubscription(eventName: string) {
  return (onChange: () => void) => {
    window.addEventListener(eventName, onChange);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener(eventName, onChange);
      window.removeEventListener('storage', onChange);
    };
  };
}

const subscribeLocale = createSubscription(LOCALE_EVENT);
const subscribeTheme = createSubscription(THEME_EVENT);

function getSavedLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_KEY);
    if (saved === 'en' || saved === 'bn') volatileLocale = saved;
  } catch {
    // Keep the in-memory choice when browser storage is unavailable.
  }
  return volatileLocale;
}

function getSavedTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') volatileTheme = saved;
  } catch {
    // Keep the in-memory choice when browser storage is unavailable.
  }
  return volatileTheme;
}

function getServerLocale(): Locale {
  return 'en';
}

function getServerTheme(): Theme {
  return 'light';
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribeLocale, getSavedLocale, getServerLocale);
  const theme = useSyncExternalStore(subscribeTheme, getSavedTheme, getServerTheme);
  const pathname = usePathname();

  useEffect(() => {
    const content = getContent(locale);
    const slug = pathname.startsWith('/blog/') ? pathname.slice('/blog/'.length) : '';
    const article = content.articles.items.find((item) => item.slug === slug);
    const title = article ? `${article.title} | ${content.doctor.name}` : content.seo.title;
    const descriptionText = article?.excerpt ?? content.seo.description;
    const socialDescription = article?.excerpt ?? content.seo.openGraphDescription;
    document.documentElement.lang = locale;
    document.title = title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');
    if (description) description.content = descriptionText;
    if (ogTitle) ogTitle.content = title;
    if (ogDescription) ogDescription.content = socialDescription;
    if (twitterTitle) twitterTitle.content = title;
    if (twitterDescription) twitterDescription.content = descriptionText;
  }, [locale, pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const setLocale = useCallback((nextLocale: Locale) => {
    volatileLocale = nextLocale;
    try {
      window.localStorage.setItem(LOCALE_KEY, nextLocale);
    } catch {
      // The locale still updates for this session without persistent storage.
    }
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    volatileTheme = nextTheme;
    try {
      window.localStorage.setItem(THEME_KEY, nextTheme);
    } catch {
      // The theme still updates for this session without persistent storage.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, [theme]);

  const value = useMemo(() => ({ locale, setLocale, theme, toggleTheme, content: getContent(locale) }), [locale, setLocale, theme, toggleTheme]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used within LocaleProvider');
  return context;
}
