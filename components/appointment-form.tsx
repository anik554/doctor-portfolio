'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, CalendarDays, CheckCircle2, Mail, UserRound } from 'lucide-react';
import { useLocale } from '@/components/locale-provider';

export function AppointmentForm() {
  const { content: t } = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const contact = String(formData.get('contact') ?? '').trim();
    if (!name || !contact) {
      setFormError(true);
      setSubmitted(false);
      return;
    }

    setFormError(false);
    setSubmitted(true);
    const lines = [
      `${t.contact.formLabels.name}: ${name}`,
      `${t.contact.formLabels.contact}: ${contact}`,
      `${t.contact.formLabels.date}: ${String(formData.get('date') || '—')}`,
      `${t.contact.formLabels.area}: ${String(formData.get('area') || '—')}`,
    ];
    const mailto = `mailto:${t.chamber.email}?subject=${encodeURIComponent(t.contact.formSubject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    window.location.href = mailto;
  }

  return <form className="appointment-form" onSubmit={handleSubmit}>
    <div className="form-heading"><span className="form-heading-icon"><CalendarDays size={21} /></span><div><h3>{t.contact.formTitle}</h3><p>{t.contact.formIntro}</p></div></div>
    <div className="form-grid">
      <label className="form-field form-field-wide"><span>{t.contact.formName}<b aria-hidden="true">*</b></span><div className="field-control"><UserRound size={17} /><input autoComplete="name" name="name" placeholder={t.contact.formNamePlaceholder} required /></div></label>
      <label className="form-field form-field-wide"><span>{t.contact.formContact}<b aria-hidden="true">*</b></span><div className="field-control"><Mail size={17} /><input autoComplete="email" name="contact" placeholder={t.contact.formContactPlaceholder} required /></div></label>
      <label className="form-field"><span>{t.contact.formDate}</span><input className="plain-control" type="date" name="date" /></label>
      <label className="form-field"><span>{t.contact.formArea}</span><select className="plain-control" name="area" defaultValue=""><option value="">{t.contact.formAreaPlaceholder}</option>{t.services.items.map((service) => <option key={service.title} value={service.title}>{service.title}</option>)}</select></label>
    </div>
    <p className="form-privacy">{t.contact.formPrivacy}</p>
    {formError && <p className="form-feedback form-error" role="alert">{t.contact.formRequired}</p>}
    {submitted && <p className="form-feedback form-success" role="status"><CheckCircle2 size={17} />{t.contact.formSent}</p>}
    <button className="button button-primary form-submit" type="submit">{t.contact.formSubmit}<ArrowRight size={17} /></button>
  </form>;
}
