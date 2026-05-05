"use client";

import { useState } from "react";
import { FAQ as FAQData } from "@/lib/constants";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

// ── Category config ────────────────────────────────────────────
const CATEGORIES = [
  "All",
  "General",
  "Breast Surgery",
  "Hernia",
  "Recovery",
  "Safety",
] as const;

type Category = (typeof CATEGORIES)[number];

const catStyle: Record<string, { dot: string; tag: string; tagText: string }> =
  {
    General: {
      dot: "bg-blue-500",
      tag: "bg-blue-50   dark:bg-blue-950",
      tagText: "text-blue-700  dark:text-blue-300",
    },
    "Breast Surgery": {
      dot: "bg-pink-500",
      tag: "bg-pink-50   dark:bg-pink-950",
      tagText: "text-pink-700  dark:text-pink-300",
    },
    Hernia: {
      dot: "bg-green-600",
      tag: "bg-green-50  dark:bg-green-950",
      tagText: "text-green-700 dark:text-green-300",
    },
    Recovery: {
      dot: "bg-amber-500",
      tag: "bg-amber-50  dark:bg-amber-950",
      tagText: "text-amber-700 dark:text-amber-300",
    },
    Safety: {
      dot: "bg-violet-500",
      tag: "bg-violet-50 dark:bg-violet-950",
      tagText: "text-violet-700 dark:text-violet-300",
    },
  };

export function FAQ() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [openId, setOpenId] = useState<number | null>(FAQData[0]?.id ?? null);

  const visible =
    activeCategory === "All"
      ? FAQData
      : FAQData.filter((f) => f.category === activeCategory);

  return (
    <section id="faq" className="bg-secondary/20 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center space-y-4 mb-16 animate-in fade-in duration-700">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <span className="text-primary font-semibold text-sm">FAQ</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground">
            Everything you need to know
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Find answers about our services, procedures, and patient care
          </p>
        </div>

        {/* ── Category filter pills ───────────────────── */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 w-full">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setOpenId(null);
              }}
              className={cn(
                "px-4 py-1.5 rounded-full text-md font-semibold border transition-all duration-200",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground/60 border-border hover:border-primary/40 hover:text-foreground",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Accordion ──────────────────────────────── */}
        <div className="space-y-2.5 mb-5 w-full">
          {visible.map((item, index) => {
            const isOpen = openId === item.id;
            const style = catStyle[item.category] ?? catStyle["General"];

            return (
              <div
                key={item.id}
                className={cn(
                  "rounded-xl border overflow-hidden transition-all duration-200 animate-in fade-in slide-in-from-bottom-2",
                  isOpen
                    ? "border-primary/25 bg-card shadow-sm"
                    : "border-border bg-card hover:border-border/80",
                )}
                style={{ animationDelay: `${index * 35}ms` }}
              >
                {/* Question row */}
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Category dot */}
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full shrink-0",
                        style.dot,
                      )}
                    />
                    <span className="text-md font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 shrink-0 text-foreground/40 transition-transform duration-300",
                      isOpen && "rotate-180 text-primary",
                    )}
                  />
                </button>

                {/* Answer panel */}
                {isOpen && (
                  <div className="px-5 pb-5 border-t border-border animate-in fade-in slide-in-from-top-1 duration-150">
                    {/* Category tag */}
                    <span
                      className={cn(
                        "inline-block mt-3.5 mb-2.5 text-md font-semibold px-2.5 py-0.5 rounded-full",
                        style.tag,
                        style.tagText,
                      )}
                    >
                      {item.category}
                    </span>
                    <p className="text-md text-foreground/65 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          {visible.length === 0 && (
            <p className="text-center text-lg text-foreground/40 py-10">
              No questions in this category yet.
            </p>
          )}
        </div>

        {/* ── CTA panel ──────────────────────────────── */}
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center">
          <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
            Still have questions?
          </h3>
          <p className="text-md text-foreground/60 mb-6 max-w-md mx-auto">
            Don&apos;t hesitate to reach out. Our team is ready to help with
            anything not covered above.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all"
          >
            Contact us →
          </a>
        </div>
      </div>
    </section>
  );
}
