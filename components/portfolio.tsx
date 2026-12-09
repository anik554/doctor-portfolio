'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Building2, Check, ChevronDown, Clock3, ClipboardList, GraduationCap, HeartHandshake, MapPin, ShieldCheck, Stethoscope, Play } from 'lucide-react';
import { useLocale } from '@/components/locale-provider';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { AppointmentForm } from '@/components/appointment-form';

const serviceIcons = [Stethoscope, ClipboardList, HeartHandshake];
const serviceImages = ['/images/general-surgery-illustration.jpg', '/images/laparoscopic-illustration.jpg', '/images/breast-surgery-illustration.jpg'];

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
            <div className="hero-credential-pills"><span><GraduationCap size={16} />{t.credentials.degrees}</span><span><Stethoscope size={16} />{t.doctor.specialty}</span>{t.doctor.additionalSpecialties.map((specialty) => <span key={specialty}><ShieldCheck size={16} />{specialty}</span>)}</div>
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
              <div className="portrait-caption"><div><span className="caption-kicker">{t.hero.credential}</span><strong>{t.doctor.name}</strong><div className="portrait-training"><small>{t.credentials.trainingLabel}</small><div className="portrait-training-list">{t.credentials.training.map((item) => <span key={item}>{item}</span>)}</div></div></div><span className="portrait-seal"><Stethoscope size={20} /></span></div>
            </div>
            <div className="image-caption"><span className="caption-rule" />{t.hero.imageCaption}</div>
          </div>
        </div>
        <div className="hero-bottom site-width"><span>{t.doctor.specialty}</span><span className="hero-scroll">{t.doctor.scrollLabel} <ArrowDown size={14} /></span></div>
      </section>

      <section className="credentials-band" aria-label={t.about.eyebrow}>
        <div className="credentials-grid site-width">
          <article className="credential-fact"><span className="credential-icon"><GraduationCap size={23} /></span><div><small>{t.credentials.degreeLabel}</small><strong>{t.credentials.degrees}</strong></div><span className="credential-index">01</span></article>
          <article className="credential-fact"><span className="credential-icon"><Stethoscope size={22} /></span><div><small>{t.credentials.specialtyLabel}</small><strong>{t.credentials.specialty}</strong></div><span className="credential-index">02</span></article>
          <article className="credential-fact credential-fact-academic"><span className="credential-icon"><Building2 size={22} /></span><div><small>{t.credentials.academicLabel}</small><strong>{t.credentials.designation}</strong><span>{t.credentials.institution}</span></div><a href={t.doctor.profileSourceUrl} target="_blank" rel="noreferrer" aria-label={t.doctor.profileSourceLabel}><ArrowUpRight size={17} /></a></article>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="site-width about-grid">
          <div className="section-heading about-heading"><p className="eyebrow"><span className="eyebrow-line" />{t.about.eyebrow}</p><h2>{t.about.title}</h2><p>{t.about.copy}</p><div className="about-list">{t.about.details.map((item) => <div key={item}><span className="list-check"><Check size={14} /></span><span>{item}</span></div>)}</div></div>
          <div className="about-aside-stack">
            <aside className="principle-card"><div className="principle-icon"><HeartHandshake size={22} /></div><p className="card-kicker">{t.about.eyebrow}</p><h3>{t.about.noteTitle}</h3><p>{t.about.note}</p><div className="card-index">01 <span>—</span> 03</div></aside>
            <figure className="recognition-card"><div className="recognition-photo"><Image src="/images/dr-ishrat-certificate.png" alt={t.certificate.imageAlt} fill sizes="(max-width: 600px) 90vw, (max-width: 1100px) 45vw, 34vw" /></div><figcaption><span>{t.certificate.label}</span><strong>{t.certificate.caption}</strong><small>{t.certificate.role}</small></figcaption></figure>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="site-width">
          <div className="section-heading centered-heading"><p className="eyebrow"><span className="eyebrow-line" />{t.services.eyebrow}<span className="eyebrow-line" /></p><h2>{t.services.title}</h2><p>{t.services.intro}</p></div>
          <div className="service-grid">{t.services.items.map((item, index) => { const Icon = serviceIcons[index]; return <article className="service-card" key={item.title}><div className="service-art"><Image src={serviceImages[index]} alt={item.imageAlt} fill sizes="(max-width: 600px) 90vw, (max-width: 1100px) 45vw, 30vw" className="service-art-image" /><span className="service-art-wash" /><span className="service-icon"><Icon size={22} strokeWidth={1.7} /></span><span className="service-number">0{index + 1}</span></div><div className="service-copy"><h3>{item.title}</h3><p>{item.description}</p><Link href="/#contact" className="service-link">{t.nav.contact}<ArrowUpRight size={16} /></Link></div></article>; })}</div>
          <p className="medical-note"><ShieldCheck size={18} /><span>{t.services.disclaimer}<small>{t.ui.illustrativeImage}</small></span></p>
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="site-width approach-grid">
          <div className="section-heading approach-heading"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />{t.approach.eyebrow}</p><h2>{t.approach.title}</h2><p>{t.approach.intro}</p><Link className="button button-light" href="/#contact">{t.nav.book}<ArrowRight size={16} /></Link></div>
          <div className="steps-list">{t.approach.steps.map((step) => <article className="step-item" key={step.number}><span className="step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><ArrowUpRight className="step-arrow" size={17} /></article>)}</div>
        </div>
      </section>

      <section className="section interviews-section" id="interviews" aria-labelledby="interviews-title">
        <div className="site-width">
          <div className="section-heading centered-heading interviews-heading"><p className="eyebrow"><span className="eyebrow-line" />{t.interviews.eyebrow}<span className="eyebrow-line" /></p><h2 id="interviews-title">{t.interviews.title}</h2><p>{t.interviews.intro}</p></div>
          <div className="interview-grid">{t.interviews.items.map((item) => <article className="interview-card" key={item.id}>
            <div className="interview-player"><iframe src={`https://www.youtube-nocookie.com/embed/${item.id}`} title={item.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>
            <div className="interview-copy"><span className="interview-channel"><Play size={13} fill="currentColor" />{item.channel}</span><h3>{item.title}</h3><p>{item.description}</p><a href={`https://youtu.be/${item.id}`} target="_blank" rel="noreferrer">{t.interviews.playLabel}<ArrowUpRight size={16} /></a></div>
          </article>)}</div>
          <p className="interview-disclaimer"><ShieldCheck size={17} />{t.interviews.disclaimer}</p>
        </div>
      </section>

      <section className="section article-section" id="articles">
        <div className="site-width">
          <div className="article-heading-row"><div className="section-heading"><p className="eyebrow"><span className="eyebrow-line" />{t.articles.eyebrow}</p><h2>{t.articles.title}</h2><p>{t.articles.intro}</p></div><span className="article-mark"><BookOpen size={25} /></span></div>
          <div className="insight-layout">
            {t.articles.items.slice(0, 1).map((item) => <article className="insight-feature" key={item.slug}>
              <div className="insight-image"><Image src="/images/laparoscopic-illustration.jpg" alt={t.services.items[1].imageAlt} fill sizes="(max-width: 760px) 90vw, 48vw" /><span className="insight-image-label"><BookOpen size={15} />{t.articles.eyebrow}</span></div>
              <div className="insight-copy"><div className="article-meta"><span>{item.category}</span><span>01 / 04</span></div><h3>{item.title}</h3><p>{item.excerpt}</p><Link href={`/blog/${item.slug}`} className="article-link">{t.articles.read}<ArrowRight size={17} /></Link></div>
            </article>)}
            <div className="insight-list">{t.articles.items.slice(1).map((item, index) => <Link className="insight-row" href={`/blog/${item.slug}`} key={item.slug}><span className="insight-row-number">0{index + 2}</span><span className="insight-row-copy"><small>{item.category}</small><strong>{item.title}</strong><span>{item.excerpt}</span></span><ArrowUpRight className="insight-row-arrow" size={20} /></Link>)}</div>
          </div>
          <div className="insight-footer"><span><ShieldCheck size={17} />{t.articles.disclaimer}</span><Link href="/#contact">{t.articles.cta}<ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="site-width faq-grid"><div className="section-heading faq-heading"><p className="eyebrow"><span className="eyebrow-line" />{t.faq.eyebrow}</p><h2>{t.faq.title}</h2><p>{t.contact.response}</p><Link href="/#contact" className="text-link">{t.nav.contact}<ArrowRight size={16} /></Link></div><div className="faq-list">{t.faq.items.map((item, index) => <details className="faq-item" key={item.question}><summary><span className="faq-index">0{index + 1}</span><span>{item.question}</span><ChevronDown size={18} className="faq-chevron" /></summary><p>{item.answer}</p></details>)}</div></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="site-width contact-grid"><div className="contact-intro"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />{t.contact.eyebrow}</p><h2>{t.contact.title}</h2><p>{t.contact.intro}</p><div className="chamber-card"><div className="chamber-card-heading"><span className="chamber-icon"><MapPin size={21} /></span><div><small>{t.chamber.sectionLabel}</small><h3>{t.chamber.name}</h3></div><span className="chamber-open"><i />{t.doctor.cityShort}</span></div><div className="chamber-address"><small>{t.chamber.addressLabel}</small><p>{t.chamber.address}</p></div><div className="chamber-schedule"><span className="chamber-schedule-icon"><Clock3 size={19} /></span><div><small>{t.chamber.scheduleLabel}</small><strong>{t.chamber.days.join(' · ')}</strong><b>{t.chamber.time}</b></div></div><p className="chamber-note">{t.chamber.scheduleNote}</p><div className="chamber-actions"><a className="button button-light chamber-book" href={t.chamber.bookingUrl} target="_blank" rel="noreferrer">{t.chamber.bookingLabel}<ArrowUpRight size={16} /></a><a className="careline-link" href={`tel:${t.chamber.careLine}`}><span>{t.chamber.careLineLabel}</span><strong>{t.chamber.careLine}</strong></a></div><a className="chamber-email" href={`mailto:${t.chamber.email}`}>{t.chamber.email}</a></div></div><AppointmentForm /><p className="emergency-note"><ShieldCheck size={16} />{t.contact.emergency}</p></div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
