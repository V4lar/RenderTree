import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { PageHero } from '@/components/PageHero';
import { ServiceTour } from '@/components/service/ServiceTour';
import { TOURS } from '@/content/en/tours';
import { GROUPS, findGroup, groupSlug, itemHref, itemSlug, servicePage } from '@/content/en/services';
import s from '../group.module.css';

type Props = { params: Promise<{ group: string; item: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GROUPS.flatMap((group) => group.items.map((item) => ({ group: groupSlug(group), item: itemSlug(item) })));
}

const find = async (params: Props['params']) => {
  const { group: groupParam, item: itemParam } = await params;
  const group = findGroup(groupParam);
  const item = group?.items.find((entry) => itemSlug(entry) === itemParam);
  return group && item ? { group, item } : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await find(params);
  if (!found) return {};
  return { title: found.item.name, description: found.item.summary };
}

// A long name is set on two lines, broken at the space nearest its middle.
const lines = (name: string) => {
  if (name.length < 17) return [name];
  const middle = name.length / 2;
  const spaces = [...name.matchAll(/ /g)].map((match) => match.index ?? 0);
  const at = spaces.reduce((best, index) => (Math.abs(index - middle) < Math.abs(best - middle) ? index : best), spaces[0]);
  return [name.slice(0, at), name.slice(at + 1)];
};

export default async function ItemPage({ params }: Props) {
  const found = await find(params);
  if (!found) notFound();
  const { group, item } = found;
  const all = GROUPS.flatMap((entry) => entry.items.map((service) => ({ group: entry, item: service })));
  const at = all.findIndex((entry) => entry.item === item);
  const next = all[(at + 1) % all.length];

  return (
    <>
      <main id="main">
        <PageHero
          label={`${group.lineName} / ${group.title}`}
          lines={lines(item.name)}
          body={item.summary}
          piece={group.line === 'technology' ? 'block' : 'arc'}
        />

        <ServiceTour key={item.name} steps={item.steps} plan={TOURS[item.name]} label={servicePage.tour} hint={servicePage.hint} />

        <section className={`${s.item} ${s.arrive}`} aria-labelledby="arrive-title">
          <p className={`label ${s.slate}`} data-reveal="rise">
            {servicePage.arrive}
          </p>
          <h2 id="arrive-title" className={s.name} data-reveal="lines">
            <span className="mask">
              <span data-text={servicePage.get}>{servicePage.get}</span>
            </span>
          </h2>
          <ul className={s.arriveList} data-reveal-group>
            {item.get.map((line, index) => (
              <li key={line}>
                <span className={`label ${s.slate}`}>{String(index + 1).padStart(2, '0')}</span>
                {line}
              </li>
            ))}
          </ul>
          <div className={s.arriveFoot}>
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

        <nav className={s.onward} aria-label="More services">
          <Link href={itemHref(next.group, next.item)} className={s.next}>
            <span className="label">
              {servicePage.next}: {next.group.lineName} / {next.group.title}
            </span>
            <span className={s.nextTitle}>
              {next.item.name} <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
          <Link href={`/services/${groupSlug(group)}`} className={s.all}>
            {servicePage.back(group.title)}
          </Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
