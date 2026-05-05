"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { DOCTOR } from "@/lib/constants";
import Image from "next/image";

export function Hero() {
  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-background via-background to-primary/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <span className="text-primary font-semibold text-sm">
                  Welcome to Expert Surgical Care
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                <span className="text-primary">{DOCTOR.name}</span>
              </h1>
              <p className="text-xl text-primary font-semibold">
                {DOCTOR.title}
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed max-w-xl">
                {DOCTOR.bio}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 gap-2 group"
              >
                Schedule Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={`tel:${DOCTOR.phone}`}
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-secondary text-foreground font-semibold hover:bg-secondary/80 transition-all gap-2"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex gap-8 pt-6 border-t border-border">
              <div>
                <div className="text-3xl font-bold text-primary">20+</div>
                <p className="text-sm text-foreground/70">Years Experience</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">1000+</div>
                <p className="text-sm text-foreground/70">
                  Surgeries Completed
                </p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">98%</div>
                <p className="text-sm text-foreground/70">
                  Patient Satisfaction
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative animate-in fade-in slide-in-from-right-8 duration-700 delay-100">
            <div className="relative">
              {/* Decorative Background */}
              <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-primary/5 rounded-2xl blur-3xl" />

              {/* Main Image Area */}
              <div className="relative bg-linear-to-br from-primary/10 to-primary/5 rounded-2xl p-8 border border-primary/20 backdrop-blur-sm">
                <Image
                  src="/dr_ishrat.jpeg"
                  alt="Prof. Dr. Ishrat Jahan"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>

              {/* Floating Cards */}
              <div className="absolute top-8 -left-4 bg-card p-4 rounded-lg shadow-lg border border-border max-w-xs animate-float">
                <p className="text-sm font-semibold text-foreground">
                  Advanced Surgical Care
                </p>
                <p className="text-xs text-foreground/60 mt-1">
                  State-of-the-art techniques
                </p>
              </div>
              <div
                className="absolute -bottom-4 -right-4 bg-card p-4 rounded-lg shadow-lg border border-border max-w-xs animate-float"
                style={{ animationDelay: "0.5s" }}
              >
                <p className="text-sm font-semibold text-foreground">
                  Patient Focused
                </p>
                <p className="text-xs text-foreground/60 mt-1">
                  Compassionate care always
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
