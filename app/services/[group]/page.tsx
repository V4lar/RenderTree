import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Drawing } from '@/components/Drawing';
import type { DrawingName } from '@/components/drawings';
import { Footer } from '@/components/Footer';
import { PageHero } from '@/components/PageHero';
import { GROUPS, findGroup, groupSlug, itemHref, servicePage, slugify } from '@/content/en/services';
import s from './group.module.css';

type Props = { params: Promise<{ group: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GROUPS.map((group) => ({ group: groupSlug(group) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const group = findGroup((await params).group);
  if (!group) return {};
  return { title: group.title, description: `${group.body} ${group.items.map((item) => item.name).join(', ')}.` };
}

export default async function GroupPage({ params }: Props) {
  const group = findGroup((await params).group);
  if (!group) notFound();
  const at = GROUPS.indexOf(group);
  const next = GROUPS[(at + 1) % GROUPS.length];

  return (
    <>
      <main id="main">
        <PageHero
          label={`${group.lineName} / ${group.index}`}
          lines={[group.title]}
          body={group.body}
          piece={group.line === 'technology' ? 'block' : 'arc'}
        >
          <nav className={s.inside} aria-label={servicePage.inside} data-reveal-group>
            {group.items.map((item) => (
              <a key={item.name} href={`#${slugify(item.name)}`}>
                <span>{item.name}</span>
                <span aria-hidden="true">&darr;</span>
              </a>
            ))}
          </nav>
        </PageHero>

        {group.items.map((item, index) => (
          <section key={item.name} id={slugify(item.name)} className={s.item} aria-labelledby={`${slugify(item.name)}-title`}>
            <header className={s.head}>
              <div className={s.plate} data-reveal="rise">
                <Drawing name={group.drawing as DrawingName} />
              </div>
              <div>
                <p className={`label ${s.slate}`} data-reveal="rise">
                  {group.index}.{index + 1}
                </p>
                <h2 id={`${slugify(item.name)}-title`} className={s.name} data-reveal="lines">
                  <span className="mask">
                    <span data-text={item.name}>{item.name}</span>
                  </span>
                </h2>
                <p className={`lede ${s.summary}`} data-reveal="rise">
                  {item.summary}
                </p>
                <Link href={itemHref(group, item)} className={s.take} data-reveal="rise">
                  {servicePage.take} <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </header>

            {/* How it runs: a short visual tour of the work, start to finish. */}
            <div className={s.runs}>
              <h3 className={`label ${s.slate}`} data-reveal="rise">
                {servicePage.runs}
              </h3>
              <div className={s.track} aria-hidden="true">
                <i data-reveal="draw" />
              </div>
              <ol className={s.steps} data-reveal-group>
                {item.steps.map((step, number) => (
                  <li key={step.title}>
                    <span className={s.node} aria-hidden="true" />
                    <span className={`label ${s.slate}`}>{String(number + 1).padStart(2, '0')}</span>
                    <strong>{step.title}</strong>
                    <span>{step.body}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className={s.foot}>
              <div data-reveal="rise">
                <h3 className={`label ${s.slate}`}>{servicePage.get}</h3>
                <ul className={s.get}>
                  {item.get.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <div data-reveal="rise">
                <h3 className={`label ${s.slate}`}>{servicePage.example}</h3>
                <p className={s.example}>{item.example}</p>
                <p className={s.note}>{servicePage.exampleNote}</p>
              </div>
              <div className={s.meets} data-reveal="rise">
                <h3 className="label">{servicePage.meets(group.other)}</h3>
                <p>{item.meets}</p>
              </div>
            </div>
          </section>
        ))}

        {group.proof.length > 0 && (
          <section className={s.proof} aria-label={servicePage.proof}>
            <p className={`label ${s.slate}`}>{servicePage.proof}</p>
            {group.proof.map((proof) => (
              <figure key={proof.name}>
                <blockquote>{proof.quote}</blockquote>
                <figcaption>
                  {proof.name}, {proof.role}
                </figcaption>
              </figure>
            ))}
          </section>
        )}

        <nav className={s.onward} aria-label="More services">
          <Link href={`/services/${groupSlug(next)}`} className={s.next}>
            <span className="label">
              {servicePage.next}: {next.lineName} / {next.index}
            </span>
            <span className={s.nextTitle}>
              {next.title} <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
          <Link href="/services" className={s.all}>
            {servicePage.all}
          </Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
