import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { BLOG_POSTS} from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { BLOG_CONTENT } from "@/lib/blogDetailsData";

const categoryStyles: Record<string, string> = {
  Surgery:
    "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  Recovery:
    "bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300",
  Education:
    "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  "Breast Surgery":
    "bg-pink-50 text-pink-700 dark:bg-pink-950 dark:text-pink-300",
};

// ── Static params ──────────────────────────────────────────────
export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

// ── Dynamic metadata ───────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Prof. Dr. Ishrat Jahan`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

// ── Page ───────────────────────────────────────────────────────
export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;                          // ← await in Next 15
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const content = BLOG_CONTENT[slug];
  if (!post || !content) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <main className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">

        {/* ── Back ─────────────────────────────────── */}
        <Link
          href="/#blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary mb-10 hover:opacity-70 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to articles
        </Link>

        {/* ── Hero image ────────────────────────────── */}
        <div className="relative w-full h-72 sm:h-105 rounded-2xl overflow-hidden mb-8 border border-border">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* ── Category pill ─────────────────────────── */}
        <span
          className={cn(
            "inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full mb-4",
            categoryStyles[post.category]
          )}
        >
          {post.category}
        </span>

        {/* ── Title ─────────────────────────────────── */}
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground leading-tight mb-6">
          {post.title}
        </h1>

        {/* ── Author bar ────────────────────────────── */}
        <div className="flex items-center gap-3 pb-6 mb-8 border-b border-border">
          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary shrink-0">
            IJ
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground leading-none mb-1">
              Prof. Dr. Ishrat Jahan
            </p>
            <div className="flex items-center gap-3 text-[11px] text-foreground/45">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>

        {/* ── Article body ──────────────────────────── */}
        <article
          className="
            prose prose-sm sm:prose-base max-w-none
            prose-headings:font-serif prose-headings:font-semibold prose-headings:text-foreground prose-headings:tracking-tight
            prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-3
            prose-p:text-foreground/65 prose-p:leading-[1.85]
            prose-li:text-foreground/65 prose-li:leading-relaxed prose-li:my-1
            prose-strong:text-foreground prose-strong:font-semibold
            prose-ul:my-4
            dark:prose-invert
          "
        >
          {content}
        </article>

        {/* ── CTA ───────────────────────────────────── */}
        <div className="mt-14 p-8 rounded-2xl bg-primary/5 border border-primary/20 text-center">
          <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
            Have questions about this topic?
          </h3>
          <p className="text-sm text-foreground/60 mb-6 max-w-sm mx-auto">
            Schedule a personal consultation with Prof. Dr. Ishrat Jahan.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all"
          >
            Book a consultation →
          </Link>
        </div>

        {/* ── Related posts ─────────────────────────── */}
        {related.length > 0 && (
          <div className="mt-14">
            <h3 className="font-serif text-xl font-semibold text-foreground mb-5">
              More articles
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/blog/${r.slug}`}
                  className="group flex gap-3 p-4 rounded-xl border border-border hover:border-primary/25 bg-card transition-all duration-200"
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                    <Image
                      src={r.image}
                      alt={r.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={cn(
                        "inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mb-1.5",
                        categoryStyles[r.category]
                      )}
                    >
                      {r.category}
                    </span>
                    <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">
                      {r.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}