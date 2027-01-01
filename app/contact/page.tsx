import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';
import { PageHero } from '@/components/PageHero';
import { site } from '@/content/en/site';
import s from '../inner.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Tell us what needs to grow. Two phone lines: Egypt and T\u00fcrkiye.',
};

export default function ContactPage() {
  const { contact, phones } = site;
  // With the email settings in place (see app/api/contact/route.ts) the form sends an email.
  // Without them it writes the answers into a WhatsApp message instead, so it works either way.
  const formOn = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO);
  return (
    <>
      <main id="main">
        <PageHero label={contact.hero.label} lines={contact.hero.lines} body={contact.hero.body} piece="slant">
          <ContactForm copy={contact.form} phones={phones} mode={formOn ? 'email' : 'direct'} />
          <p className={s.orCall}>
            <span className="label">{contact.form.orCall}</span>
            {phones.map((phone) => (
              <a key={phone.href} href={phone.href}>
                {phone.place} {phone.display}
              </a>
            ))}
          </p>
        </PageHero>

        <section className={s.paper} aria-labelledby="start-title">
          <p className={`label ${s.slate}`} data-reveal="rise">
            {contact.start.label}
          </p>
          <h2 id="start-title" className={`display ${s.statement}`} data-reveal="rise">
            {contact.start.title}
          </h2>
          <ol data-reveal-group>
            {contact.start.rows.map((row) => (
              <li key={row.index} className={s.methodRow}>
                <span className={s.numeral} aria-hidden="true">
                  {row.index}
                </span>
                <h3 className={s.methodTitle}>{row.title}</h3>
                <p className={`lede ${s.slate}`}>{row.body}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer call={false} />
    </>
  );
}
