import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Drawing } from '@/components/Drawing';
import type { DrawingName } from '@/components/drawings';
import { Tour } from '@/components/tour/Tour';
import { slugify } from '@/content/en/services';
import { site } from '@/content/en/site';
import s from './home.module.css';

export default function HomePage() {
  const { after, sides } = site;
  return (
    <>
      <main id="main">
        <Tour />

        {/* The two sides, side by side and at the same weight. */}
        <section className={s.sides} aria-labelledby="sides-title">
          {/* What is built, in outline. What is seen, in solid. The two rows pass each other. */}
          <div className={s.band} aria-hidden="true">
            {sides.band.map((row, index) => (
              <p key={row[0]} className={index === 0 ? s.bandWire : s.bandSolid} data-band={index}>
                {[...row, ...row, ...row].map((word, at) => (
                  <span key={`${word}-${at}`}>{word}</span>
                ))}
              </p>
            ))}
          </div>
          <p className={`label ${s.dim}`} data-reveal="rise">
            {sides.label}
          </p>
          <h2 id="sides-title" className={`headline ${s.sidesTitle}`} data-reveal="rise">
            {sides.title}
          </h2>
          <div className={s.columns}>
            {sides.columns.map((column) => (
              <article key={column.name} className={s.column}>
                <header className={s.columnHead}>
                  <span className={`label ${s.amber}`}>{column.number}</span>
                  <h3 className={s.columnName} data-reveal="lines">
                    <span className="mask">
                      <span data-text={column.name}>{column.name}</span>
                    </span>
                  </h3>
                  <p className={s.columnBody}>{column.body}</p>
                </header>
                <ul className={s.rows} data-reveal-group>
                  {column.rows.map((row) => (
                    <li key={row.name}>
                      <Link href={`/services/${slugify(row.name)}`} className={s.row}>
                        <span className={s.plate}>
                          <Drawing name={row.drawing as DrawingName} />
                        </span>
                        <span>
                          <span className={s.rowName}>{row.name}</span>
                          <span className={s.rowItems}>{row.items}</span>
                        </span>
                        <span className={s.rowOpen} aria-hidden="true">
                          &rarr;
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={column.link.href} className={s.columnLink}>
                  {column.link.label} <span aria-hidden="true">&rarr;</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* After the tour: the way into the rest of the site. */}
        <section className={s.after} aria-labelledby="after-title">
          <p className={`label ${s.slate}`} data-reveal="rise">
            {after.label}
          </p>
          <h2 id="after-title" className={`display ${s.afterTitle}`} data-reveal="rise">
            {after.title}
          </h2>
          <ul className={s.links} data-reveal-group>
            {after.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={s.link}>
                  <span className={`label ${s.slate}`}>{link.index}</span>
                  <span className={s.linkTitle}>{link.title}</span>
                  <span className={s.linkBody}>{link.body}</span>
                  <span className={s.arrow} aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer call={false} />
    </>
  );
}
