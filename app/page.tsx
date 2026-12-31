import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Tour } from '@/components/tour/Tour';
import { site } from '@/content/en/site';
import s from './home.module.css';

export default function HomePage() {
  const { after } = site;
  return (
    <>
      <main id="main">
        <Tour />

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
