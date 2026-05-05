"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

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

export function Blog() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center space-y-3 mb-14 animate-in fade-in duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
            <span className="text-primary text-xs font-semibold tracking-wide">
              Blog
            </span>
          </div>
          <h2 className="font-serif text-4xl font-semibold text-foreground tracking-tight">
            Latest articles & insights
          </h2>
          <p className="text-sm text-foreground/60 max-w-xl mx-auto">
            Expert knowledge on surgery, recovery, and patient wellbeing
          </p>
        </div>

        {/* Featured post — full-width horizontal card */}
        <Link
          href={`/blog/${featured.slug}`}
          className="group grid grid-cols-1 md:grid-cols-2 rounded-2xl border border-border overflow-hidden hover:border-primary/25 hover:shadow-md transition-all duration-200 mb-5 animate-in fade-in slide-in-from-bottom-3"
        >
          {/* Image */}
          <div className="relative h-56 md:h-auto overflow-hidden">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>

          {/* Content */}
          <div className="bg-card flex flex-col justify-between p-8 border-t md:border-t-0 md:border-l border-border">
            <div>
              <span
                className={cn(
                  "inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full mb-4",
                  categoryStyles[featured.category]
                )}
              >
                {featured.category}
              </span>
              <h3 className="font-serif text-2xl font-semibold text-foreground group-hover:text-primary transition-colors leading-snug mb-3">
                {featured.title}
              </h3>
              <p className="text-sm text-foreground/55 leading-relaxed">
                {featured.excerpt}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-4 text-xs text-foreground/45">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3 h-3" />
                  {new Date(featured.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  {featured.readTime}
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:gap-2.5 transition-all duration-200">
                Read article
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </div>
        </Link>

        {/* Secondary cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {rest.map((post, index) => (
            <Link
              key={post.id}
              href={`blog/${post.slug}`}
              className="group bg-card rounded-xl border border-border hover:border-primary/25 hover:shadow-sm transition-all duration-200 overflow-hidden animate-in fade-in slide-in-from-bottom-3"
              style={{ animationDelay: `${(index + 1) * 60}ms` }}
            >
              {/* Thumbnail */}
              <div className="relative h-36 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
              </div>

              <div className="p-4">
                <span
                  className={cn(
                    "inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mb-2.5",
                    categoryStyles[post.category]
                  )}
                >
                  {post.category}
                </span>
                <h3 className="font-serif text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-snug mb-3 line-clamp-2">
                  {post.title}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-foreground/40">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="text-[11px] text-foreground/40">
                    {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}