'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { useLocale } from '@/components/locale-provider';

export function SiteHeader() {
  const { content: t, locale, setLocale, theme, toggleTheme } = useLocale();
  const [open, setOpen] = useState(false);
  const nav = [
    { label: t.nav.about, href: '/#about' },
    { label: t.nav.services, href: '/#services' },
    { label: t.nav.approach, href: '/#approach' },
    { label: t.nav.interviews, href: '/#interviews' },
    { label: t.nav.articles, href: '/#articles' },
    { label: t.nav.faq, href: '/#faq' },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label={t.doctor.name} onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">IJ</span>
          <span className="brand-copy"><strong>{t.doctor.name}</strong><small>{t.doctor.tagline}</small></span>
        </Link>
        <nav className="desktop-nav" aria-label={t.doctor.navLabel}>
          {nav.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        </nav>
        <div className="header-actions">
          <button className="theme-button" type="button" onClick={toggleTheme} aria-label={theme === 'light' ? t.doctor.darkMode : t.doctor.lightMode} title={theme === 'light' ? t.doctor.darkMode : t.doctor.lightMode}>
            {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
          </button>
          <button className="language-button" type="button" onClick={() => setLocale(locale === 'en' ? 'bn' : 'en')} aria-label={locale === 'en' ? t.doctor.switchToBengali : t.doctor.switchToEnglish}>
            <span className="language-dot" />{t.nav.language}
          </button>
          <Link className="header-cta" href="/#contact">{t.nav.book}<ArrowUpRight size={15} aria-hidden="true" /></Link>
          <button className="menu-button" type="button" onClick={() => setOpen((current) => !current)} aria-label={t.nav.menu} aria-expanded={open} aria-controls="mobile-nav">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && <nav className="mobile-nav" id="mobile-nav" aria-label={t.doctor.navLabel}>
        {nav.map((item) => <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
        <Link className="mobile-contact" href="/#contact" onClick={() => setOpen(false)}>{t.nav.contact}</Link>
      </nav>}
    </header>
  );
}
