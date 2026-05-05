'use client';

import { SERVICES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

export function Services() {

  const accentConfig: Record<string, { bar: string; icon: string; tag: string; tagText: string }> = {
  teal:   { bar: "bg-[#1D9E75]", icon: "bg-[#E1F5EE]", tag: "bg-[#E1F5EE]", tagText: "text-[#0F6E56]" },
  blue:   { bar: "bg-[#185FA5]", icon: "bg-[#E6F1FB]", tag: "bg-[#E6F1FB]", tagText: "text-[#185FA5]" },
  green:  { bar: "bg-[#3B6D11]", icon: "bg-[#EAF3DE]", tag: "bg-[#EAF3DE]", tagText: "text-[#3B6D11]" },
  pink:   { bar: "bg-[#D4537E]", icon: "bg-[#FBEAF0]", tag: "bg-[#FBEAF0]", tagText: "text-[#993556]" },
  purple: { bar: "bg-[#534AB7]", icon: "bg-[#EEEDFE]", tag: "bg-[#EEEDFE]", tagText: "text-[#534AB7]" },
  amber:  { bar: "bg-[#BA7517]", icon: "bg-[#FAEEDA]", tag: "bg-[#FAEEDA]", tagText: "text-[#854F0B]" },
};
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-16 animate-in fade-in duration-700">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <span className="text-primary font-semibold text-sm">SERVICES</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground">
            Comprehensive Surgical Services
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Advanced surgical solutions delivered with expertise, compassion, and commitment to your health
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {SERVICES.map((service, index) => {
        const colors = accentConfig[service.accent];
        return (
          <div
            key={service.id}
            className={cn(
              "group relative bg-card rounded-xl p-6 border border-border overflow-hidden",
              "hover:-translate-y-0.5 hover:border-border/80 hover:shadow-md",
              "transition-all duration-200",
              "animate-in fade-in slide-in-from-bottom-3"
            )}
            style={{ animationDelay: `${index * 60}ms` }}
          >
            {/* Top accent bar — reveals on hover */}
            <div
              className={cn(
                "absolute top-0 left-0 right-0 h-0.75 opacity-0 group-hover:opacity-100 transition-opacity duration-200",
                colors.bar
              )}
            />

            {/* Icon */}
            <div
              className={cn(
                "w-15 h-15 rounded-[10px] flex items-center justify-center text-4xl mb-3",
                colors.icon
              )}
            >
              {service.icon}
            </div>

            {/* Tag */}
            <span
              className={cn(
                "inline-block text-sm text-foreground/70 font-medium tracking-wider uppercase px-2 py-0.5 rounded mb-2.5",
                colors.tag,
                colors.tagText
              )}
            >
              {service.tag}
            </span>

            {/* Title */}
            <h3 className="text-sm font-semibold text-foreground mb-3 leading-snug">
              {service.title}
            </h3>

            {/* Divider */}
            <div className="h-px bg-border mb-3" />

            {/* Description */}
            <p className="text-sm text-foreground/65 leading-relaxed mb-4">
              {service.description}
            </p>

            {/* CTA */}
            
          </div>
        );
      })}
    </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-foreground/70 mb-6">
            Want to know more about a specific service?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 gap-2 group"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
