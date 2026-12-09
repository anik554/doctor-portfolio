'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { useLocale } from '@/components/locale-provider';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export function ArticlePage({ slug }: { slug: string }) {
  const { content: t } = useLocale();
  const article = t.articles.items.find((item) => item.slug === slug);
  if (!article) return <><SiteHeader /><main className="article-missing"><h1>{t.doctor.missingArticle}</h1><Link href="/">{t.articles.back}</Link></main><SiteFooter /></>;

  return <><SiteHeader /><main className="article-page"><div className="article-shell">
    <Link href="/#articles" className="back-link"><ArrowLeft size={16} />{t.articles.back}</Link>
    <div className="article-category"><BookOpen size={16} />{article.category}</div>
    <h1>{article.title}</h1><p className="article-deck">{article.excerpt}</p>
    <div className="article-byline"><span className="byline-mark">IJ</span><div><strong>{t.doctor.name}</strong><small>{t.articles.published}</small></div></div>
    <article className="article-body">{article.body.map((paragraph, index) => <p key={`${article.slug}-${index}`}>{paragraph}</p>)}</article>
    <aside className="article-source"><BookOpen size={18} /><div><small>{t.ui.sources}</small><a href={article.sourceUrl} target="_blank" rel="noreferrer">{article.sourceLabel}<ArrowRight size={15} /></a></div></aside>
    <aside className="article-disclaimer"><strong>{t.articles.disclaimerTitle}</strong><p>{t.articles.disclaimer}</p></aside>
    <div className="article-cta"><h2>{t.articles.ctaTitle}</h2><Link className="button button-primary" href="/#contact">{t.articles.cta}<ArrowRight size={16} /></Link></div>
  </div></main><SiteFooter /></>;
}
