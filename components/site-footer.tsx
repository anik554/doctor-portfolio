'use client';

import Link from 'next/link';
import { useLocale } from '@/components/locale-provider';

export function SiteFooter() {
  const { content: t } = useLocale();
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-identity"><span className="brand-mark" aria-hidden="true">IJ</span><div><strong>{t.doctor.name}</strong><p>{t.footer.short}</p></div></div>
      <div className="footer-links"><strong>{t.footer.links}</strong><Link href="/#about">{t.nav.about}</Link><Link href="/#services">{t.nav.services}</Link><Link href="/#articles">{t.nav.articles}</Link></div>
      <div className="footer-links"><strong>{t.footer.contact}</strong><Link href="/#contact">{t.nav.contact}</Link><a href={`mailto:${t.chamber.email}`}>{t.chamber.email}</a></div>
    </div>
    <div className="footer-bottom"><p>{t.footer.disclaimer}</p><small>© {new Date().getFullYear()} {t.doctor.name}. {t.footer.rights}</small></div>
  </footer>;
}
