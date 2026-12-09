'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle, Phone, X } from 'lucide-react';
import { useLocale } from '@/components/locale-provider';

const localNumber = '01711266312';
const internationalNumber = '+8801711266312';
const whatsappNumber = '8801711266312';

export function FloatingContact() {
  const { content: t } = useLocale();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const contact = t.floatingContact;

  return <div className="floating-contact">
    <section className="floating-contact-panel" id="floating-contact-panel" aria-labelledby="floating-contact-title" hidden={!open}>
      <div className="floating-contact-panel-heading">
        <div><h2 id="floating-contact-title">{contact.panelTitle}</h2><p>{contact.panelDescription}</p></div>
        <button className="floating-contact-close" type="button" aria-label={contact.closeLabel} onClick={() => { setOpen(false); triggerRef.current?.focus(); }}><X size={18} /></button>
      </div>
      <a className="floating-contact-option floating-whatsapp-option" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" aria-label={`${contact.chatLabel}: ${localNumber}`}>
        <span className="floating-option-icon"><MessageCircle size={21} /></span>
        <span className="floating-option-copy"><strong>{contact.chatLabel}</strong><small>{contact.phoneNumber}</small></span>
        <ArrowUpRight size={17} className="floating-option-arrow" />
      </a>
      <a className="floating-contact-option floating-call-option" href={`tel:${internationalNumber}`} aria-label={`${contact.callLabel}: ${localNumber}`}>
        <span className="floating-option-icon"><Phone size={20} /></span>
        <span className="floating-option-copy"><strong>{contact.callLabel}</strong><small>{contact.phoneNumber}</small></span>
        <ArrowUpRight size={17} className="floating-option-arrow" />
      </a>
    </section>
    <button ref={triggerRef} className={`floating-contact-trigger${open ? ' is-open' : ''}`} type="button" aria-label={open ? contact.closeLabel : contact.triggerLabel} aria-expanded={open} aria-controls="floating-contact-panel" onClick={() => setOpen((value) => !value)}>
      <span className="floating-trigger-icon">{open ? <X size={22} /> : <MessageCircle size={23} />}</span>
      <span className="floating-trigger-label">{contact.triggerLabel}</span>
    </button>
  </div>;
}
