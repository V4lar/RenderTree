import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { PageHero } from '@/components/PageHero';
import { site } from '@/content/en/site';
import s from '../inner.module.css';

export const metadata: Metadata = {
  title: 'Company',
  description: 'The gap RenderTree closes, who it works with, and the two founders.',
};

export default function CompanyPage() {
  const { company } = site;
  return (
    <>
      <main id="main">
        <PageHero label={company.hero.label} lines={company.hero.lines} body={company.hero.body} piece="block" />

        <section className={s.paper} aria-labelledby="idea-title">
          <p className={`label ${s.slate}`} data-reveal="rise">
            {company.idea.label}
          </p>
          <h2 id="idea-title" className={`headline ${s.statement}`} style={{ maxInlineSize: '22em' }} data-reveal="rise">
            {company.idea.title}
          </h2>
          <div className={s.sides}>
            {company.idea.sides.map((side, index) => (
              <div key={side.title} className={`${s.side} ${index === 1 ? s.sideAmber : ''}`} data-reveal="build">
                <p className="label">{side.kicker}</p>
                <div>
                  <h3 className={s.sideTitle}>{side.title}</h3>
                  <ul className={`label ${s.chips}`}>
                    {side.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={s.ink} aria-labelledby="gap-title">
          <p className={`label ${s.dim}`} data-reveal="rise">
            {company.gap.label}
          </p>
          <div className={s.gap}>
            <h2 id="gap-title" className="display" data-reveal="rise">
              {company.gap.lead} <span className={s.mute}>{company.gap.rest}</span>
            </h2>
            <ul className={s.stack} data-reveal-group>
              {company.gap.sides.map((side) => (
                <li key={side.title}>
                  <h3 className="title">{side.title}</h3>
                  <p className={s.dim}>{side.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.question} data-reveal="rise">
            <p className={`label ${s.dim}`}>{company.gap.questionLabel}</p>
            <p className={s.quote}>&ldquo;{company.gap.question}&rdquo;</p>
          </div>
        </section>

        <section className={s.paper} aria-labelledby="clients-title">
          <div className={s.split}>
            <div className={s.aside}>
              <p className={`label ${s.slate}`} data-reveal="rise">
                {company.clients.label}
              </p>
              <p className={`lede ${s.slate}`} data-reveal="rise">
                {company.clients.body}
              </p>
            </div>
            <div>
              <h2 id="clients-title" className="display" style={{ marginBlockEnd: '0.9em' }} data-reveal="rise">
                {company.clients.title}
              </h2>
              <ul data-reveal-group>
                {company.clients.promises.map((promise) => (
                  <li key={promise.title} className={s.promiseRow}>
                    <h3 className={s.promiseTitle}>{promise.title}</h3>
                    <p className={`lede ${s.slate}`}>{promise.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="founders" className={`${s.paper} ${s.tight}`} aria-labelledby="founders-title">
          <p className={`label ${s.slate}`} data-reveal="rise">
            {company.founders.label}
          </p>
          <div className={s.head}>
            <h2 id="founders-title" className="display" data-reveal="rise">
              {company.founders.title}
            </h2>
            <p className={`lede ${s.slate}`} data-reveal="rise">
              {company.founders.body}
            </p>
          </div>
          <ul className={s.people}>
            {company.founders.people.map((person) => (
              <li key={person.name} className={s.person} data-reveal="build">
                <div>
                  <p className={`label ${s.amber}`}>{person.line}</p>
                  <h3 className={s.personName}>{person.name}</h3>
                  <p className={s.dim}>{person.background}</p>
                </div>
                <ul className={s.work}>
                  {person.work.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
