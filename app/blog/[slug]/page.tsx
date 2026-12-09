import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticlePage } from '@/components/article-page';
import en from '@/src/locales/en';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return en.articles.items.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = en.articles.items.find((item) => item.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title} | ${en.doctor.name}`,
    description: article.excerpt,
    openGraph: { title: article.title, description: article.excerpt, type: 'article' },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  if (!en.articles.items.some((article) => article.slug === slug)) notFound();
  return <ArticlePage slug={slug} />;
}
