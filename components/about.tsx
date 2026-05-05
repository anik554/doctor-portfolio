'use client';

import { Award, BookOpen, Users } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <span className="text-primary font-semibold text-sm">ABOUT DR. ISHRAT</span>
              </div>
              <h2 className="text-4xl font-bold text-foreground">
                Leading Excellence in Surgical Care
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Prof. Dr. Ishrat Jahan brings over two decades of surgical expertise to every procedure. With a commitment to patient safety and optimal outcomes, she combines traditional surgical principles with cutting-edge innovations to deliver exceptional care.
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-4">
              {[
                { icon: Award, title: "Board Certified Surgeon", desc: "Specialized training in general and minimally invasive surgery" },
                { icon: BookOpen, title: "Continuous Education", desc: "Regular participation in international surgical conferences" },
                { icon: Users, title: "Patient-Centered Care", desc: "Personalized treatment plans tailored to each patient's needs" },
              ].map((item, index) => (
                <div key={index} className="flex gap-4 group">
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-sm text-foreground/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Qualifications */}
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700 delay-100">
            <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/20 transition-colors">
              <h3 className="text-xl font-semibold text-foreground mb-4">Education & Qualifications</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-primary">MD Surgery</p>
                  <p className="text-sm text-foreground/70">University of Dhaka, Bangladesh</p>
                </div>
                <div className="h-px bg-border" />
                <div>
                  <p className="font-semibold text-primary">Fellowship in Minimally Invasive Surgery</p>
                  <p className="text-sm text-foreground/70">International Surgical Institute</p>
                </div>
                <div className="h-px bg-border" />
                <div>
                  <p className="font-semibold text-primary">Advanced Trauma Surgery Certificate</p>
                  <p className="text-sm text-foreground/70">Advanced Trauma Life Support</p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/20 transition-colors">
              <h3 className="text-xl font-semibold text-foreground mb-4">Professional Affiliations</h3>
              <div className="space-y-3">
                <p className="text-sm text-foreground/70">• Bangladesh Medical Association</p>
                <p className="text-sm text-foreground/70">• International Association of Surgeons</p>
                <p className="text-sm text-foreground/70">• Asian Surgical Society</p>
                <p className="text-sm text-foreground/70">• Minimally Invasive Surgery Society</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
