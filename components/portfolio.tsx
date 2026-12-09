'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, ClipboardList, HeartHandshake, Mail, MapPin, ShieldCheck, Stethoscope } from 'lucide-react';
import { useLocale } from '@/components/locale-provider';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

const serviceIcons = [Stethoscope, ClipboardList, ShieldCheck, HeartHandshake];
const trustIcons = [HeartHandshake, BookOpen, ShieldCheck];

export function Portfolio() {
  const { content: t } = useLocale();

  return <>
    <SiteHeader />
    <main>
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-grid site-width">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" />{t.hero.eyebrow}</p>
            <h1 id="hero-title">{t.hero.title}</h1>
            <p className="hero-intro">{t.hero.intro}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/#contact">{t.hero.primary}<ArrowRight size={17} aria-hidden="true" /></Link>
              <Link className="text-link" href="/#services">{t.hero.secondary}<ArrowDown size={16} aria-hidden="true" /></Link>
            </div>
            <p className="hero-note"><span className="note-check"><Check size={13} /></span>{t.hero.note}</p>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <div className="portrait-topline"><span>{t.doctor.profileLabel}</span><span className="portrait-status"><i /> {t.doctor.cityShort}</span></div>
              <div className="portrait-image">
                <Image src="/dr_ishrat.jpeg" alt={t.doctor.imageAlt} fill priority sizes="(max-width: 760px) 88vw, 42vw" className="doctor-photo" />
              </div>
              <div className="portrait-caption"><div><span className="caption-kicker">{t.hero.credential}</span><strong>{t.doctor.name}</strong><span>{t.doctor.role} · {t.doctor.city}</span></div><span className="portrait-seal"><Stethoscope size={20} /></span></div>
            </div>
            <div className="image-caption"><span className="caption-rule" />{t.hero.imageCaption}</div>
          </div>
        </div>
        <div className="hero-bottom site-width"><span>{t.doctor.specialty}</span><span className="hero-scroll">{t.doctor.scrollLabel} <ArrowDown size={14} /></span></div>
      </section>

      <section className="trust-strip" aria-label={t.doctor.specialty}>
        <div className="trust-inner site-width">{t.trust.map((item, index) => { const Icon = trustIcons[index]; return <div className="trust-item" key={item}><Icon size={18} strokeWidth={1.7} /><span>{item}</span></div>; })}</div>
      </section>

      <section className="section about-section" id="about">
        <div className="site-width about-grid">
          <div className="section-heading about-heading"><p className="eyebrow"><span className="eyebrow-line" />{t.about.eyebrow}</p><h2>{t.about.title}</h2><p>{t.about.copy}</p><div className="about-list">{t.about.details.map((item) => <div key={item}><span className="list-check"><Check size={14} /></span><span>{item}</span></div>)}</div></div>
          <aside className="principle-card"><div className="principle-icon"><HeartHandshake size={22} /></div><p className="card-kicker">{t.about.eyebrow}</p><h3>{t.about.noteTitle}</h3><p>{t.about.note}</p><div className="card-index">01 <span>—</span> 03</div></aside>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="site-width">
          <div className="section-heading centered-heading"><p className="eyebrow"><span className="eyebrow-line" />{t.services.eyebrow}<span className="eyebrow-line" /></p><h2>{t.services.title}</h2><p>{t.services.intro}</p></div>
          <div className="service-grid">{t.services.items.map((item, index) => { const Icon = serviceIcons[index]; return <article className="service-card" key={item.title}><div className="service-card-top"><span className="service-icon"><Icon size={21} strokeWidth={1.7} /></span><span className="service-number">0{index + 1}</span></div><h3>{item.title}</h3><p>{item.description}</p><Link href="/#contact" className="service-link">{t.nav.contact}<ArrowUpRight size={15} /></Link></article>; })}</div>
          <p className="medical-note"><ShieldCheck size={17} />{t.services.disclaimer}</p>
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="site-width approach-grid">
          <div className="section-heading approach-heading"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />{t.approach.eyebrow}</p><h2>{t.approach.title}</h2><p>{t.approach.intro}</p><Link className="button button-light" href="/#contact">{t.nav.book}<ArrowRight size={16} /></Link></div>
          <div className="steps-list">{t.approach.steps.map((step) => <article className="step-item" key={step.number}><span className="step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><ArrowUpRight className="step-arrow" size={17} /></article>)}</div>
        </div>
      </section>

      <section className="section article-section" id="articles">
        <div className="site-width">
          <div className="article-heading-row"><div className="section-heading"><p className="eyebrow"><span className="eyebrow-line" />{t.articles.eyebrow}</p><h2>{t.articles.title}</h2><p>{t.articles.intro}</p></div><span className="article-mark"><BookOpen size={24} /></span></div>
          <div className="article-grid">{t.articles.items.map((item, index) => <article className="article-card" key={item.slug}><div className="article-meta"><span>{item.category}</span><span>0{index + 1} / 0{t.articles.items.length}</span></div><h3>{item.title}</h3><p>{item.excerpt}</p><Link href={`/blog/${item.slug}`} className="article-link">{t.articles.read}<ArrowRight size={16} /></Link></article>)}</div>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="site-width faq-grid"><div className="section-heading faq-heading"><p className="eyebrow"><span className="eyebrow-line" />{t.faq.eyebrow}</p><h2>{t.faq.title}</h2><p>{t.contact.response}</p><Link href="/#contact" className="text-link">{t.nav.contact}<ArrowRight size={16} /></Link></div><div className="faq-list">{t.faq.items.map((item, index) => <details className="faq-item" key={item.question}><summary><span className="faq-index">0{index + 1}</span><span>{item.question}</span><ChevronDown size={18} className="faq-chevron" /></summary><p>{item.answer}</p></details>)}</div></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="site-width contact-grid"><div className="contact-intro"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />{t.contact.eyebrow}</p><h2>{t.contact.title}</h2><p>{t.contact.intro}</p><div className="contact-details"><div className="contact-detail"><span className="contact-icon"><Mail size={18} /></span><div><small>{t.contact.emailLabel}</small><a href={`mailto:${t.doctor.email}?subject=${encodeURIComponent(t.contact.mailSubject)}`}>{t.doctor.email}<ArrowUpRight size={14} /></a></div></div><div className="contact-detail"><span className="contact-icon"><MapPin size={18} /></span><div><small>{t.contact.locationLabel}</small><strong>{t.contact.location}</strong></div></div></div></div><aside className="contact-card"><span className="contact-card-mark"><Mail size={23} /></span><h3>{t.nav.book}</h3><p>{t.contact.response}</p><a className="button button-primary contact-button" href={`mailto:${t.doctor.email}?subject=${encodeURIComponent(t.contact.mailSubject)}`}>{t.contact.button}<ArrowRight size={16} /></a></aside><p className="emergency-note"><ShieldCheck size={16} />{t.contact.emergency}</p></div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
