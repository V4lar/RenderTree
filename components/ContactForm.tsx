'use client';

import { useRef, useState, type FormEvent } from 'react';
import s from './contact-form.module.css';

type Copy = {
  steps: readonly string[];
  side: { question: string; options: readonly { value: string; name: string; line: string }[] };
  services: { question: string; technology: readonly string[]; growth: readonly string[] };
  stage: { question: string; options: readonly string[] };
  timing: { question: string; options: readonly string[] };
  message: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  optional: string;
  office: string;
  next: string;
  back: string;
  send: string;
  sendDirect: string;
  sending: string;
  sent: string;
  sentBody: string;
  opened: string;
  openedBody: string;
  failed: string;
};

type Phone = { place: string; display: string; href: string };

/**
 * The contact form: three short steps instead of one long page. What you need, where you are, where we reply.
 * The first answer decides which services the second question offers.
 * mode "email": the answers are posted to /api/contact and sent by email.
 * mode "direct": no email is set up yet, so the answers are written into a WhatsApp message to the office the visitor picks.
 */
export function ContactForm({ copy, phones, mode }: { copy: Copy; phones: readonly Phone[]; mode: 'email' | 'direct' }) {
  const [step, setStep] = useState(0);
  const [side, setSide] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'opened' | 'failed'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const last = copy.steps.length - 1;

  const services =
    side === 'Technology' ? copy.services.technology : side === 'Growth' ? copy.services.growth : [...copy.services.technology, ...copy.services.growth];

  // Only the step on screen is checked before moving on.
  const valid = () => {
    const current = formRef.current?.querySelector<HTMLFieldSetElement>(`[data-step="${step}"]`);
    if (!current) return true;
    for (const field of Array.from(current.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea'))) {
      if (!field.checkValidity()) {
        field.reportValidity();
        return false;
      }
    }
    return true;
  };

  const go = (to: number) => {
    if (to > step && !valid()) return;
    setStep(to);
    requestAnimationFrame(() => {
      const form = formRef.current;
      if (!form) return;
      // Bring the new question to the top of the screen if the last one had pushed it out of view.
      const top = form.getBoundingClientRect().top;
      if (top < 70 || top > window.innerHeight * 0.5) {
        const lenis = (window as unknown as { __lenis?: { scrollTo: (target: HTMLElement, options: { offset: number }) => void } }).__lenis;
        if (lenis) lenis.scrollTo(form, { offset: -96 });
        else form.scrollIntoView({ block: 'start' });
      }
      form.querySelector<HTMLElement>(`[data-step="${to}"] legend`)?.focus({ preventScroll: true });
    });
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < last) {
      go(step + 1);
      return;
    }
    if (!valid()) return;
    const form = new FormData(event.currentTarget);
    const answers = {
      side: String(form.get('side') ?? ''),
      services: form.getAll('services').map(String),
      stage: String(form.get('stage') ?? ''),
      timing: String(form.get('timing') ?? ''),
      message: String(form.get('message') ?? ''),
      name: String(form.get('name') ?? ''),
      company: String(form.get('company') ?? ''),
      email: String(form.get('email') ?? ''),
      phone: String(form.get('phone') ?? ''),
      website: String(form.get('website') ?? ''),
    };

    if (mode === 'direct') {
      if (answers.website) return;
      const office = phones.find((phone) => phone.href === form.get('office')) ?? phones[0];
      const lines = [
        `Hello RenderTree. This is ${answers.name}${answers.company ? ` from ${answers.company}` : ''}.`,
        `We need: ${answers.side}${answers.services.length ? ` (${answers.services.join(', ')})` : ''}.`,
        answers.stage && `Where we are: ${answers.stage}.`,
        answers.timing && `When: ${answers.timing}.`,
        answers.message && answers.message,
        answers.email && `Email: ${answers.email}`,
      ].filter(Boolean);
      window.open(`https://wa.me/${office.href.replace(/\D/g, '')}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
      setState('opened');
      return;
    }

    setState('sending');
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(answers) });
      if (!response.ok) throw new Error('not sent');
      setState('sent');
    } catch {
      setState('failed');
    }
  };

  if (state === 'sent' || state === 'opened') {
    return (
      <div className={s.done} role="status">
        <p className={s.doneTitle}>{state === 'sent' ? copy.sent : copy.opened}</p>
        <p>{state === 'sent' ? copy.sentBody : copy.openedBody}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} className={s.form} onSubmit={submit} noValidate>
      <ol className={s.progress} aria-label={`Step ${step + 1} of ${copy.steps.length}`}>
        {copy.steps.map((name, index) => (
          <li key={name} data-state={index < step ? 'done' : index === step ? 'now' : 'next'}>
            <span className="label">
              {String(index + 1).padStart(2, '0')} {name}
            </span>
          </li>
        ))}
      </ol>

      {/* Step 1: what is needed. The answer decides which services are offered next. */}
      <fieldset className={s.step} data-step="0" hidden={step !== 0}>
        <legend tabIndex={-1}>{copy.side.question}</legend>
        <div className={s.tiles}>
          {copy.side.options.map((option, index) => (
            <label key={option.value} className={s.tile}>
              <input type="radio" name="side" value={option.value} required checked={side === option.value} onChange={() => setSide(option.value)} />
              <span>
                <em className="label">{String(index + 1).padStart(2, '0')}</em>
                <strong>{option.name}</strong>
                <small>{option.line}</small>
              </span>
            </label>
          ))}
        </div>
        {side && (
          <div className={s.group}>
            <p className="label">{copy.services.question}</p>
            <div className={s.chips}>
              {services.map((service) => (
                <label key={service} className={s.chip}>
                  <input type="checkbox" name="services" value={service} />
                  <span>{service}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </fieldset>

      {/* Step 2: where the business is, and when. */}
      <fieldset className={s.step} data-step="1" hidden={step !== 1}>
        <legend tabIndex={-1}>{copy.stage.question}</legend>
        <div className={s.chips}>
          {copy.stage.options.map((option) => (
            <label key={option} className={`${s.chip} ${s.wideChip}`}>
              <input type="radio" name="stage" value={option} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        <div className={s.group}>
          <p className="label">{copy.timing.question}</p>
          <div className={s.chips}>
            {copy.timing.options.map((option) => (
              <label key={option} className={s.chip}>
                <input type="radio" name="timing" value={option} />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </div>
        <label className={s.field}>
          <span className="label">
            {copy.message} <em>{copy.optional}</em>
          </span>
          <textarea name="message" rows={3} maxLength={4000} />
        </label>
      </fieldset>

      {/* Step 3: who is asking. Asked last, when the rest is already done. */}
      <fieldset className={s.step} data-step="2" hidden={step !== 2}>
        <legend tabIndex={-1}>{copy.steps[2]}</legend>
        <div className={s.fields}>
          <label className={s.field}>
            <span className="label">{copy.name}</span>
            <input name="name" type="text" autoComplete="name" required maxLength={120} />
          </label>
          <label className={s.field}>
            <span className="label">
              {copy.company} <em>{copy.optional}</em>
            </span>
            <input name="company" type="text" autoComplete="organization" maxLength={160} />
          </label>
          <label className={s.field}>
            <span className="label">
              {copy.email} {mode === 'direct' && <em>{copy.optional}</em>}
            </span>
            <input name="email" type="email" inputMode="email" autoComplete="email" required={mode === 'email'} maxLength={200} />
          </label>
          <label className={s.field}>
            <span className="label">
              {copy.phone} <em>{copy.optional}</em>
            </span>
            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={40} />
          </label>
        </div>
        {mode === 'direct' && (
          <div className={s.group}>
            <p className="label">{copy.office}</p>
            <div className={s.chips}>
              {phones.map((phone, index) => (
                <label key={phone.href} className={s.chip}>
                  <input type="radio" name="office" value={phone.href} defaultChecked={index === 0} />
                  <span>
                    {phone.place} {phone.display}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}
        {/* Not for people. A script that fills every field gives itself away here. */}
        <label className={s.trap} aria-hidden="true">
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </fieldset>

      <div className={s.end}>
        {step > 0 && (
          <button type="button" className={s.back} onClick={() => go(step - 1)}>
            <span aria-hidden="true">&larr;</span> {copy.back}
          </button>
        )}
        <button className={s.send} type="submit" disabled={state === 'sending' || (step === 0 && !side)}>
          {step < last ? copy.next : state === 'sending' ? copy.sending : mode === 'direct' ? copy.sendDirect : copy.send}
          <span aria-hidden="true">&rarr;</span>
        </button>
        {state === 'failed' && (
          <p className={s.failed} role="alert">
            {copy.failed}{' '}
            {phones.map((phone, index) => (
              <span key={phone.href}>
                {index > 0 && ', '}
                <a href={phone.href}>
                  {phone.place} {phone.display}
                </a>
              </span>
            ))}
            .
          </p>
        )}
      </div>
    </form>
  );
}
