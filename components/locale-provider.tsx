'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { getContent, type Locale } from '@/src/locales';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  content: ReturnType<typeof getContent>;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const STORAGE_KEY = 'doctor-locale';
const CHANGE_EVENT = 'doctor-locale-change';

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

function getSavedLocale(): Locale {
  return window.localStorage.getItem(STORAGE_KEY) === 'bn' ? 'bn' : 'en';
}

function getServerLocale(): Locale {
  return 'en';
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSavedLocale, getServerLocale);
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

  const setLocale = useCallback((nextLocale: Locale) => {
    window.localStorage.setItem(STORAGE_KEY, nextLocale);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const value = useMemo(() => ({ locale, setLocale, content: getContent(locale) }), [locale, setLocale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used within LocaleProvider');
  return context;
}
