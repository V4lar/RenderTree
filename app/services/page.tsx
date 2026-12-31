import { Drawing } from '@/components/Drawing';
import type { DrawingName } from '@/components/drawings';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Piece } from '@/components/Logo';
import { PageHero } from '@/components/PageHero';
import { slugify } from '@/content/en/services';
import { site } from '@/content/en/site';
import s from '../inner.module.css';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Technology and Growth. The systems a business runs on, and how it reaches customers and grows its sales.',
};

export default function ServicesPage() {
  const { services, tour } = site;
  return (
    <>
      <main id="main">
        <PageHero label={services.hero.label} lines={services.hero.lines} body={services.hero.body} piece="arc" />

        {services.lines.map((line, index) => (
          <section
            key={line.id}
            id={line.id}
            className={`${s.paper} ${index > 0 ? s.tight : ''}`}
            aria-labelledby={`${line.id}-title`}
          >
            <div className={s.split}>
              <div className={s.aside}>
                <p className={s.figure} aria-hidden="true" data-reveal="rise">
                  {line.number}
                </p>
                <h2 id={`${line.id}-title`} className={s.asideTitle} data-reveal="rise">
                  {line.title}
                </h2>
                <p className={`lede ${s.slate}`} data-reveal="rise">
                  {line.body}
                </p>
                <div className={s.asideShape} aria-hidden="true" data-reveal="rise">
                  <Piece name={line.piece} tone="ink" />
                </div>
              </div>
              <div>
                {line.groups.map((group) => (
                  <article key={group.index} className={s.group}>
                    <p className={`label ${s.slate}`} data-reveal="rise">
                      {group.index}
                    </p>
                    <div className={s.groupHead} data-reveal="rise">
                      <h3 className={s.groupTitle}>
                        <Link href={`/services/${slugify(group.title)}`} className={s.groupLink}>
                          <span className={s.groupPlate}>
                            <Drawing name={group.drawing as DrawingName} />
                          </span>
                          {group.title}
                        </Link>
                      </h3>
                      <p className={`lede ${s.slate}`}>{group.body}</p>
                    </div>
                    <ul className={s.links} data-reveal-group>
                      {group.items.map((item) => (
                        <li key={item.name}>
                          <Link href={`/services/${slugify(group.title)}/${slugify(item.name)}`}>
                            <span className={s.rowName}>{item.name}</span>
                            <span className={s.slate}>{item.note}</span>
                            <span className={s.open}>
                              Tour <span aria-hidden="true">&rarr;</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className={s.ink} aria-labelledby="loop-title">
          <p className={`label ${s.dim}`} data-reveal="rise">
            {services.loop.label}
          </p>
          <h2 id="loop-title" className={`display ${s.statement}`} data-reveal="rise">
            {services.loop.lead} <span className={s.mute}>{services.loop.rest}</span>
          </h2>
          <ol className={s.loop} data-reveal-group>
            {services.loop.steps.map((step) => (
              <li key={step.index} className={step.title === 'Measure' ? s.signal : undefined}>
                <p className={`label ${s.loopHead}`}>
                  <span>{step.index}</span>
                  <span aria-hidden="true">&rarr;</span>
                </p>
                <h3 className={s.loopTitle}>{step.title}</h3>
                <p className={s.dim}>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={s.paper} aria-labelledby="practice-title">
          <div className={s.practice}>
            <div>
              <p className={`label ${s.slate}`} data-reveal="rise">
                {services.practice.label}
              </p>
              <h2 id="practice-title" className="headline" style={{ marginBlockStart: '0.5em' }} data-reveal="rise">
                {services.practice.title}
              </h2>
              <div className={s.note} data-reveal="rise">
                <p className="label">Illustration</p>
                <p className={s.slate}>{services.practice.note}</p>
              </div>
            </div>
            <ol className={s.table} data-reveal-group>
              {services.practice.rows.map((row) => (
                <li key={row.index}>
                  <span className={`label ${s.slate}`}>{row.index}</span>
                  <span className="title">{row.side}</span>
                  <span className={s.tableBody}>{row.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="method" className={`${s.paper} ${s.tight}`} aria-labelledby="method-title">
          <p className={`label ${s.slate}`} data-reveal="rise">
            {services.method.label}
          </p>
          <div className={s.head}>
            <h2 id="method-title" className="display" data-reveal="rise">
              {services.method.title}
            </h2>
            <p className={`lede ${s.slate}`} data-reveal="rise">
              {services.method.body}
            </p>
          </div>
          <ol data-reveal-group>
            {tour.method.steps.map((step) => (
              <li key={step.numeral} className={s.methodRow}>
                <span className={s.numeral} aria-hidden="true">
                  {step.numeral}
                </span>
                <h3 className={s.methodTitle}>{step.title}</h3>
                <p className={`lede ${s.slate}`}>{step.body}</p>
              </li>
            ))}
          </ol>
          <p className={s.close} data-reveal="draw">
            <span className={s.square} aria-hidden="true" />
            {services.method.close}
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
