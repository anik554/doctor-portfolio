'use client';

import { useState } from 'react';
import { TESTIMONIALS } from '@/lib/constants';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-16 animate-in fade-in duration-700">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <span className="text-primary font-semibold text-sm">TESTIMONIALS</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground">
            What Our Patients Say
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Real stories from patients who have experienced exceptional surgical care
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="flex flex-col lg:flex-row gap-8 items-center">
          {/* Left Navigation */}
          <button
            onClick={prev}
            className="hidden lg:flex w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors items-center justify-center shrink-0"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-primary" />
          </button>

          {/* Main Testimonial Card */}
          <div className="flex-1 animate-in fade-in duration-500 key={currentIndex}">
            <div className="bg-card rounded-2xl p-8 sm:p-12 border border-border shadow-lg">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: TESTIMONIALS[currentIndex].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-300 text-orange-300" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-2xl font-semibold text-foreground mb-8 leading-relaxed">
                &quot;{TESTIMONIALS[currentIndex].content}&quot;
              </p>

              {/* Author */}
              <div className="border-t border-border pt-6">
                <p className="font-semibold text-foreground">
                  {TESTIMONIALS[currentIndex].name}
                </p>
                <p className="text-sm text-foreground/60">
                  {TESTIMONIALS[currentIndex].role}
                </p>
              </div>
            </div>
          </div>

          {/* Right Navigation */}
          <button
            onClick={next}
            className="hidden lg:flex w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors items-center justify-center shrink-0"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-primary" />
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-primary" />
          </button>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors flex items-center justify-center"
          >
            <ChevronRight className="w-5 h-5 text-primary" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-primary w-8' : 'bg-border'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
