import { Logo, Mark, Piece } from '@/components/Logo';
import { Motion } from '@/components/motion/Motion';
import { home } from '@/content/en/home';
import s from './page.module.css';

type Group = {
  readonly index: string;
  readonly title: string;
  readonly body: string;
  readonly items: readonly string[];
};

type Line = {
  readonly number: string;
  readonly label: string;
  readonly title: string;
  readonly body: string;
  readonly groups: readonly Group[];
};

function ServiceLine({
  id,
  line,
  place,
  piece,
}: {
  id: 'technology' | 'growth';
  line: Line;
  place: 'first' | 'second';
  piece: 'block' | 'arc';
}) {
  const spacing = place === 'first' ? s.leading : s.joined;
  return (
    <section id={id} className={`${s.section} ${s.paper} ${spacing}`} aria-labelledby={`${id}-title`}>
      <div className={s.line}>
        <div className={s.stem} data-reveal="build">
          <p className={s.stemNumber} aria-hidden="true">
            {line.number}
          </p>
          {/* Where this piece of the R docks. The flat piece shows when there is no 3D. */}
          <div className={`${s.slot} ${s.slotStem} ${piece === 'block' ? s.slotBlock : s.slotArc}`} data-r-anchor={id}>
            <div className={s.fill} data-r-flat>
              <Piece name={piece} className={s.fill} />
            </div>
          </div>
          <div>
            <p className={`label ${s.dimOnInk}`}>{line.label}</p>
            <h2 id={`${id}-title`} className={`headline ${s.stemTitle}`}>
              {line.title}
            </h2>
            <p className={`lede ${s.dimOnInk}`}>{line.body}</p>
          </div>
        </div>
        <ul className={s.groups} data-reveal-group>
          {line.groups.map((group) => (
            <li key={group.index} className={s.card}>
              <div>
                <p className={`label ${s.slate}`}>{group.index}</p>
                <h3 className={`title ${s.cardTitle}`}>{group.title}</h3>
                <p className={s.slate}>{group.body}</p>
              </div>
              <ul className={s.items}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function HomePage() {
  const { hero, technology, growth, gap, impact, method, experience, contact, footer } = home;
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <Motion />

      {/* 1. Hero. Ink leads; the R is the one amber signal. The track gives the R room to assemble. */}
      <div className={s.heroTrack} data-r-track>
        <header id="top" className={s.hero}>
          <div className={s.bar} data-intro="bar">
            <a href="#top" aria-label="RenderTree, home">
              <Logo mark="amber" word="paper" className={s.lockup} />
            </a>
            <nav aria-label="Sections">
              <ul className={`label ${s.nav}`}>
                {home.nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className={s.heroBody}>
            <div className={s.heroText}>
              <p className={`label ${s.dimOnInk}`} data-intro="rise">
                {hero.label}
              </p>
              <h1 className={`display ${s.heroTitle}`} data-intro="lines">
                {hero.headline.map((part) => (
                  <span key={part}>{part}</span>
                ))}
              </h1>
              <p className={`lede ${s.heroLede}`} data-intro="rise">
                {hero.body}
              </p>
              <a className={s.cta} href={hero.cta.href} data-intro="rise">
                {hero.cta.label}
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
            <div className={s.heroMark} data-r-anchor="hero">
              <div className={s.fill} data-r-flat>
                <Mark tone="amber" className={s.fill} />
              </div>
            </div>
          </div>

          <p className={`${s.heroNote} ${s.dimOnInk}`} data-intro="rise">
            {hero.note}
          </p>
        </header>
      </div>

      <main id="main">
        {/* 2. Technology. The Block: what everything stands on. */}
        <ServiceLine id="technology" line={technology} place="first" piece="block" />

        {/* 3. Growth. The Arc: what people see first. */}
        <ServiceLine id="growth" line={growth} place="second" piece="arc" />

        {/* 4. Impact, part one: the gap */}
        <section className={`${s.section} ${s.ink}`} aria-labelledby="gap-title">
          <p className={`label ${s.dimOnInk}`} data-reveal="rise">
            {gap.label}
          </p>
          <div className={s.gap}>
            <h2 id="gap-title" className="display" data-reveal="lines">
              {gap.lead} <span className={s.mute}>{gap.rest}</span>
            </h2>
            <ul className={s.sides} data-reveal-group>
              {gap.sides.map((side) => (
                <li key={side.title} className={'signal' in side ? s.sideSignal : s.side}>
                  <h3 className="title">{side.title}</h3>
                  <p className={s.dimOnInk}>{side.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Impact, part two: one loop. The Slant: the result, going forward. */}
        <section id="impact" className={`${s.section} ${s.ink} ${s.joined}`} aria-labelledby="impact-title">
          <p className={`label ${s.dimOnInk}`} data-reveal="rise">
            {impact.label}
          </p>
          <div className={s.statementRow}>
            <h2 id="impact-title" className={`display ${s.statement}`} data-reveal="lines">
              {impact.lead} <span className={s.mute}>{impact.rest}</span>
            </h2>
            <div className={`${s.slot} ${s.slotSlant}`} data-r-anchor="impact">
              <div className={s.fill} data-r-flat>
                <Piece name="slant" className={s.fill} />
              </div>
            </div>
          </div>
          <ol className={s.loop} data-reveal-group>
            {impact.loop.map((step) => (
              <li key={step.index} className={'signal' in step ? s.stepSignal : s.step}>
                <p className={`label ${s.stepHead}`}>
                  <span>{step.index}</span>
                  <span aria-hidden="true">&rarr;</span>
                </p>
                <div>
                  <h3 className="headline">{step.title}</h3>
                  <p className={s.stepBody}>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <ul className={s.promises} data-reveal-group>
            {impact.promises.map((promise) => (
              <li key={promise.title}>
                <h3 className="title">{promise.title}</h3>
                <p className={s.dimOnInk}>{promise.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 5. Method. The R comes back together, in dark metal on paper. */}
        <section id="method" className={`${s.section} ${s.paper}`} aria-labelledby="method-title">
          <p className={`label ${s.slate}`} data-reveal="rise">
            {method.label}
          </p>
          <div className={s.split}>
            <h2 id="method-title" className="display" data-reveal="lines">
              {method.title}
            </h2>
            <div className={s.splitSide}>
              <div className={`${s.slot} ${s.slotMark}`} data-r-anchor="method">
                <div className={s.fill} data-r-flat>
                  <Mark tone="ink" className={s.fill} />
                </div>
              </div>
              <p className={`lede ${s.slate}`} data-reveal="rise">
                {method.body}
              </p>
            </div>
          </div>
          <ol className={s.steps} data-reveal-group>
            {method.steps.map((step) => (
              <li key={step.numeral}>
                <p className={s.numeral} aria-hidden="true">
                  {step.numeral}
                </p>
                <h3 className="title">{step.title}</h3>
                <p className={s.slate}>{step.body}</p>
              </li>
            ))}
          </ol>
          <p className={s.close} data-reveal="draw">
            <span className={s.square} aria-hidden="true" />
            {method.close}
          </p>
        </section>

        {/* 6. Experience */}
        <section id="experience" className={`${s.section} ${s.paper} ${s.joined}`} aria-labelledby="experience-title">
          <p className={`label ${s.slate}`} data-reveal="rise">
            {experience.label}
          </p>
          <div className={s.split}>
            <h2 id="experience-title" className="display" data-reveal="lines">
              {experience.title}
            </h2>
            <p className={`lede ${s.slate}`} data-reveal="rise">
              {experience.body}
            </p>
          </div>
          <ul className={s.founders}>
            {experience.founders.map((founder) => (
              <li key={founder.name} className={s.founder} data-reveal="build">
                <div>
                  <p className={`label ${s.amber}`}>{founder.line}</p>
                  <h3 className={`headline ${s.founderName}`}>{founder.name}</h3>
                  <p className={s.dimOnInk}>{founder.background}</p>
                </div>
                <ul className={s.work}>
                  {founder.work.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </main>

      {/* 7. Contact. The R re-forms, amber on ink. */}
      <footer id="contact" className={`${s.section} ${s.ink} ${s.contact}`} aria-labelledby="contact-title">
        <p className={`label ${s.dimOnInk}`} data-reveal="rise">
          <span className={s.square} aria-hidden="true" />
          {contact.label}
        </p>
        <div className={s.contactBody}>
          <div>
            <h2 id="contact-title" className={`display ${s.contactTitle}`} data-reveal="lines">
              {contact.title}
            </h2>
            <p className={`lede ${s.dimOnInk}`} data-reveal="rise">
              {contact.body}
            </p>
            <ul className={s.phones} data-reveal-group>
              {contact.phones.map((phone) => (
                <li key={phone.href}>
                  <p className={`label ${s.dimOnInk}`}>{phone.place}</p>
                  <a className="title" href={phone.href}>
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${s.slot} ${s.slotContact}`} data-r-anchor="contact">
            <div className={s.fill} data-r-flat>
              <Mark tone="amber" className={s.fill} />
            </div>
          </div>
        </div>
        <div className={s.colophon}>
          <Logo mark="amber" word="paper" className={s.lockup} />
          <p className={`label ${s.dimOnInk}`}>{footer.descriptor}</p>
          <p className={`label ${s.dimOnInk}`}>&copy; {year} RenderTree</p>
        </div>
      </footer>
    </>
  );
}
