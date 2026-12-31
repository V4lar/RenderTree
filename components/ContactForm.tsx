'use client';

import { useState, type FormEvent } from 'react';
import s from './contact-form.module.css';

type Copy = {
  name: string;
  company: string;
  email: string;
  phone: string;
  side: string;
  sides: readonly string[];
  message: string;
  send: string;
  sending: string;
  sent: string;
  sentBody: string;
  failed: string;
  optional: string;
};

type Phone = { place: string; display: string; href: string };

// The contact form. It posts to /api/contact, which sends the message by email.
export function ContactForm({ copy, phones }: { copy: Copy; phones: readonly Phone[] }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setState('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error('not sent');
      form.reset();
      setState('sent');
    } catch {
      setState('failed');
    }
  };

  if (state === 'sent') {
    return (
      <div className={s.done} role="status">
        <p className={s.doneTitle}>{copy.sent}</p>
        <p>{copy.sentBody}</p>
      </div>
    );
  }

  return (
    <form className={s.form} onSubmit={submit}>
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
        <span className="label">{copy.email}</span>
        <input name="email" type="email" autoComplete="email" required maxLength={200} />
      </label>
      <label className={s.field}>
        <span className="label">
          {copy.phone} <em>{copy.optional}</em>
        </span>
        <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
      </label>
      <fieldset className={`${s.field} ${s.wide} ${s.sides}`}>
        <legend className="label">{copy.side}</legend>
        {copy.sides.map((side, index) => (
          <label key={side}>
            <input type="radio" name="side" value={side} defaultChecked={index === copy.sides.length - 1} />
            <span>{side}</span>
          </label>
        ))}
      </fieldset>
      <label className={`${s.field} ${s.wide}`}>
        <span className="label">{copy.message}</span>
        <textarea name="message" rows={4} required maxLength={4000} />
      </label>
      {/* Not for people. A script that fills every field gives itself away here. */}
      <label className={s.trap} aria-hidden="true">
        Website
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <div className={`${s.wide} ${s.end}`}>
        <button className={s.send} type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? copy.sending : copy.send}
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
