'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mark } from '@/components/Logo';
import { slugify } from '@/content/en/services';
import { site } from '@/content/en/site';
import type { Engine } from './engine';
import { STATIONS } from './poses';
import s from './tour.module.css';

/**
 * The home page tour.
 *
 * One tall track with one screen pinned inside it. Scrolling does not move down a page: it moves
 * one continuous scene. The 3D engine reads the scroll progress; the words for each station are
 * scrubbed on the same timeline, so picture and text can never drift apart.
 *
 * Without WebGL, or with prefers-reduced-motion, the same content is laid out as a plain page.
 */

function Lines({ lines, className }: { lines: readonly string[]; className?: string }) {
  return (
    <span className={className}>
      {lines.map((line) => (
        <span key={line} className={s.line}>
          <span className={s.inner} data-line data-text={line}>
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}

function hasWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    return Boolean(probe.getContext('webgl2') || probe.getContext('webgl'));
  } catch {
    return false;
  }
}

type LenisLike = { scrollTo: (target: number, options?: { duration?: number }) => void };

export function Tour() {
  const router = useRouter();
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { tour } = site;

  useEffect(() => {
    const root = document.documentElement;
    const track = trackRef.current;
    const canvas = canvasRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!track || !canvas || reduced || !hasWebGL()) {
      root.classList.remove('tour-live');
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    let disposed = false;
    let engine: Engine | null = null;
    const cleanups: Array<() => void> = [];
    const q = <T extends Element>(selector: string) => Array.from(track.querySelectorAll<T>(selector));

    import('./engine')
      .then(({ createEngine }) => {
        if (disposed) return;
        const created = createEngine(canvas);
        engine = created;
        root.classList.add('tour-live', 'tour-ready');

        const context = gsap.context(() => {
          const timeline = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: track,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
              onUpdate: (self) => {
                created.setProgress(self.progress);
                const active = STATIONS.reduce((found, at, index) => (self.progress + 0.004 >= at ? index : found), 0);
                track.dataset.active = String(active);
              },
            },
          });
          // The timeline runs from 0 to 1, the same scale as the poses.
          timeline.set({}, {}, 1);

          const station = (name: string) => track.querySelector(`[data-station="${name}"]`) as Element;
          const hero = station('hero');
          const enter = (station: Element, from: number, to: number) => {
            const lines = station.querySelectorAll('[data-line]');
            const soft = station.querySelectorAll('[data-soft]');
            const span = to - from;
            timeline.set(station, { autoAlpha: 1 }, from);
            if (lines.length) {
              timeline.fromTo(
                lines,
                { yPercent: 112 },
                { yPercent: 0, duration: span * 0.7, stagger: span * 0.15, ease: 'power3.out' },
                from,
              );
            }
            if (lines.length && station !== hero) {
              // Rendered type: each line arrives as an outline, then a sweep fills it.
              const start = from + span * 0.45;
              const total = Math.min(span * 0.95, 0.996 - start);
              const duration = total / (1 + 0.4 * (lines.length - 1));
              timeline.fromTo(lines, { '--r': 0 }, { '--r': 1, duration, stagger: duration * 0.4, ease: 'power2.inOut' }, start);
            }
            if (soft.length) {
              timeline.fromTo(
                soft,
                { autoAlpha: 0, y: 26 },
                { autoAlpha: 1, y: 0, duration: span * 0.7, stagger: span * 0.08, ease: 'power2.out' },
                from + span * 0.3,
              );
            }
          };
          const leave = (station: Element, from: number, to: number) => {
            const lines = station.querySelectorAll('[data-line]');
            const soft = station.querySelectorAll('[data-soft]');
            const span = to - from;
            if (lines.length) {
              timeline.to(lines, { yPercent: -112, duration: span * 0.75, stagger: span * 0.12, ease: 'power2.in' }, from);
            }
            if (soft.length) {
              timeline.to(soft, { autoAlpha: 0, y: -22, duration: span * 0.7, ease: 'power2.in' }, from);
            }
            timeline.set(station, { autoAlpha: 0 }, to + 0.002);
          };

          // The opening line says it in type: "the unseen" is an outline until the rendering line passes.
          const unseen = hero.querySelector('[data-line]');
          if (unseen) timeline.fromTo(unseen, { '--r': 0 }, { '--r': 1, duration: 0.03, ease: 'power1.inOut' }, 0.024);
          leave(hero, 0.055, 0.095);
          enter(station('mark'), 0.105, 0.14);
          leave(station('mark'), 0.158, 0.18);
          enter(station('technology'), 0.2, 0.245);
          leave(station('technology'), 0.315, 0.342);
          enter(station('growth'), 0.37, 0.415);
          leave(station('growth'), 0.478, 0.502);
          enter(station('gap'), 0.515, 0.555);
          leave(station('gap'), 0.582, 0.604);
          enter(station('impact'), 0.625, 0.67);
          leave(station('impact'), 0.69, 0.712);
          enter(station('method'), 0.72, 0.74);
          leave(station('method'), 0.895, 0.915);
          const steps = q<HTMLElement>('[data-step]');
          const first = 0.742;
          const each = (0.895 - first) / steps.length;
          const figures = q<HTMLElement>('[data-figure]');
          steps.forEach((step, index) => {
            const from = first + index * each;
            enter(step, from, from + each * 0.28);
            leave(step, from + each * 0.8, from + each * 0.98);
            // Its figure on the right fills from left to right while the step holds: a measure of where you are.
            const figure = figures[index];
            if (!figure) return;
            timeline.fromTo(figure, { autoAlpha: 0, x: 60 }, { autoAlpha: 1, x: 0, duration: each * 0.28, ease: 'power2.out' }, from);
            timeline.fromTo(figure.querySelector('[data-text]'), { '--r': 0 }, { '--r': 1, duration: each * 0.68, ease: 'none' }, from + each * 0.12);
            timeline.to(figure, { autoAlpha: 0, x: -40, duration: each * 0.18, ease: 'power2.in' }, from + each * 0.8);
          });
          enter(station('finale'), 0.95, 0.99);

          // Large figures behind the metal: they drift across while their station holds.
          q<HTMLElement>('[data-ghost]').forEach((ghost) => {
            const [from, to] = (ghost.dataset.ghost || '0,1').split(',').map(Number);
            const span = to - from;
            timeline.fromTo(ghost, { xPercent: 14 }, { xPercent: -14, duration: span }, from);
            timeline.fromTo(ghost, { autoAlpha: 0 }, { autoAlpha: 1, duration: span * 0.25, ease: 'power1.out' }, from);
            timeline.to(ghost, { autoAlpha: 0, duration: span * 0.2, ease: 'power1.in' }, to - span * 0.2);
          });

          timeline.to(q('[data-hint]'), { autoAlpha: 0, duration: 0.03 }, 0.01);
        }, track);
        cleanups.push(() => context.revert());

        // On load: the pieces settle from further out, and the first words arrive.
        // The boot screen holds for a moment on a first visit, then lifts as the scene starts.
        const boot = track.querySelector<HTMLElement>('[data-boot]');
        const booted = root.classList.contains('booted');
        const wait = booted ? 0 : Math.max(0, 1700 - performance.now()) / 1000;
        if (boot && !booted) {
          const lift = gsap.to(boot, {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.9,
            ease: 'power3.inOut',
            delay: wait,
            onComplete: () => {
              root.classList.add('booted');
              try {
                sessionStorage.setItem('rt-boot', '1');
              } catch {}
            },
          });
          cleanups.push(() => lift.kill());
        }
        const state = { intro: 1 };
        created.setIntro(1);
        const settle = gsap.to(state, {
          intro: 0,
          delay: wait + 0.25,
          duration: 2.4,
          ease: 'power3.out',
          onUpdate: () => created.setIntro(state.intro),
        });
        const show = gsap.to(canvas, { autoAlpha: 1, duration: 1.1, ease: 'power2.out', delay: wait });
        const words = gsap.from(q('[data-intro]'), {
          y: 34,
          autoAlpha: 0,
          duration: 1.1,
          ease: 'power3.out',
          stagger: 0.1,
          delay: wait + 0.45,
        });
        cleanups.push(() => {
          settle.kill();
          show.kill();
          words.revert();
        });

        // Labels that sit beside the layers and the rings follow the 3D scene.
        const slabTags = q<HTMLElement>('[data-tag="slab"]');
        const ringTags = q<HTMLElement>('[data-tag="ring"]');
        const nodeTags = q<HTMLElement>('[data-tag="node"]');
        const pieceTags = q<HTMLElement>('[data-tag="piece"]');
        const scanTag = track.querySelector<HTMLElement>('[data-tag="scan"]');
        const chips = (tags: HTMLElement[], anchors: { x: number; y: number; alpha: number }[]) => {
          tags.forEach((tag, index) => {
            const anchor = anchors[index];
            if (!anchor) return;
            tag.style.opacity = anchor.alpha.toFixed(3);
            // Keep a label on screen when its node sits past the edge (narrow phones).
            const x = Math.min(Math.max(anchor.x, 0), window.innerWidth - tag.offsetWidth - 20);
            tag.style.transform = `translate3d(${x.toFixed(1)}px, ${anchor.y.toFixed(1)}px, 0)`;
          });
        };
        const glow = track.querySelector<HTMLElement>('[data-glow]');
        const place = (tags: HTMLElement[], anchors: { x: number; y: number; alpha: number }[]) => {
          tags.forEach((tag, index) => {
            const anchor = anchors[index];
            if (!anchor) return;
            const alpha = Math.max(0, (anchor.alpha - 0.45) / 0.55);
            tag.style.opacity = alpha.toFixed(3);
            tag.style.visibility = alpha > 0.05 ? 'visible' : 'hidden';
            // Keep a label on screen when its node sits past the edge (narrow phones).
            const x = Math.min(Math.max(anchor.x, 0), window.innerWidth - tag.offsetWidth - 20);
            tag.style.transform = `translate3d(${x.toFixed(1)}px, ${anchor.y.toFixed(1)}px, 0)`;
          });
        };

        let visible = true;
        const observer = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
        });
        observer.observe(track);

        const tick = (time: number) => {
          if (!visible) return;
          const out = created.frame(time);
          place(slabTags, out.slabs);
          place(ringTags, out.rings);
          chips(nodeTags, out.nodes);
          chips(pieceTags, out.pieces);
          if (scanTag) {
            scanTag.style.opacity = out.scan.alpha.toFixed(3);
            scanTag.style.transform = `translate3d(${Math.max(out.scan.x, 12).toFixed(1)}px, ${out.scan.y.toFixed(1)}px, 0)`;
          }
          if (glow) glow.style.opacity = (out.warm * 0.55).toFixed(3);
        };
        gsap.ticker.add(tick);

        const onResize = () => created.resize();
        const onPointer = (event: PointerEvent) =>
          created.setPointer((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
        window.addEventListener('resize', onResize);
        window.addEventListener('pointermove', onPointer, { passive: true });

        // The layers and the plates are ways in: point at one and it can be opened.
        const stage = canvas.parentElement as HTMLElement;
        const target = (event: MouseEvent) => {
          if ((event.target as Element).closest('a, button')) return null;
          const hit = created.pick(event.clientX, event.clientY);
          if (!hit) return null;
          const tags = hit.kind === 'slab' ? tour.technology.tags : tour.growth.tags;
          return tags[hit.index] ? `/services/${slugify(tags[hit.index].name)}` : null;
        };
        const onHover = (event: MouseEvent) => {
          stage.style.cursor = target(event) ? 'pointer' : '';
        };
        const onPick = (event: MouseEvent) => {
          const href = target(event);
          if (href) router.push(href);
        };
        stage.addEventListener('mousemove', onHover, { passive: true });
        stage.addEventListener('click', onPick);
        cleanups.push(() => {
          stage.removeEventListener('mousemove', onHover);
          stage.removeEventListener('click', onPick);
          stage.style.cursor = '';
        });

        cleanups.push(() => {
          gsap.ticker.remove(tick);
          observer.disconnect();
          window.removeEventListener('resize', onResize);
          window.removeEventListener('pointermove', onPointer);
          created.dispose();
          engine = null;
        });
      })
      .catch(() => {
        root.classList.remove('tour-live');
      });

    return () => {
      disposed = true;
      cleanups.reverse().forEach((cleanup) => cleanup());
      root.classList.remove('tour-ready');
    };
  }, [router]);

  const jump = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const length = track.offsetHeight - window.innerHeight;
    const y = top + (STATIONS[index] + 0.045) * length;
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    if (lenis) lenis.scrollTo(index === 0 ? top : y, { duration: 1.6 });
    else window.scrollTo({ top: index === 0 ? top : y, behavior: 'smooth' });
  };

  return (
    <section ref={trackRef} className={s.track} data-active="0" aria-label="Tour of RenderTree">
      {/* Boot: the steps a browser takes from code to picture. The third one is our name. */}
      <div className={s.boot} data-boot aria-hidden="true">
        <ol>
          {tour.boot.steps.map((step) => (
            <li key={step} className={step === 'Render tree' ? s.bootName : undefined}>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p>{tour.boot.line}</p>
        <i />
      </div>
      <div className={s.stage}>
        {/* The page takes its proportions from the mark: stem 30, gap 6, field 56. */}
        <div className={s.grid} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <p className={s.ghost} data-ghost="0.19,0.345" aria-hidden="true">
          01
        </p>
        <p className={s.ghost} data-ghost="0.36,0.505" aria-hidden="true">
          02
        </p>
        <p className={s.ghost} data-ghost="0.61,0.715" aria-hidden="true">
          1
        </p>
        <canvas ref={canvasRef} className={s.canvas} aria-hidden="true" />
        <div className={s.glow} data-glow aria-hidden="true" />
        <div className={s.shade} aria-hidden="true" />

        {/* 0. Start */}
        <div className={`${s.station} ${s.hero}`} data-station="hero">
          <div className={s.flat} aria-hidden="true">
            <Mark tone="amber" className={s.flatMark} />
          </div>
          <p className={`label ${s.dim}`} data-intro data-soft>
            {tour.hero.label}
          </p>
          <h1 className={s.heroTitle} data-intro>
            <Lines lines={tour.hero.lines} />
          </h1>
          <p className={`lede ${s.body}`} data-intro data-soft>
            {tour.hero.body}
          </p>
          <dl className={s.lists} data-intro>
            {tour.hero.lists.map((list) => (
              <div key={list.name} data-soft>
                <dt className="label">{list.name}</dt>
                <dd>{list.items}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* The mark */}
        <div className={s.station} data-station="mark">
          <p className={`label ${s.amber}`} data-soft>
            {tour.mark.label}
          </p>
          <h2 className={s.title}>
            <Lines lines={tour.mark.lines} />
          </h2>
          <p className={`lede ${s.body}`} data-soft>
            {tour.mark.body}
          </p>
          <ul className={s.notes}>
            {tour.mark.notes.map((note) => (
              <li key={note} className="label" data-soft>
                {note}
              </li>
            ))}
          </ul>
        </div>

        {/* 1. Technology */}
        <div className={s.station} data-station="technology">
          <p className={`label ${s.amber}`} data-soft>
            {tour.technology.label}
          </p>
          <h2 className={s.title}>
            <Lines lines={tour.technology.lines} />
          </h2>
          <ul className={s.fallbackTags}>
            {tour.technology.tags.map((tag) => (
              <li key={tag.name}>
                <Link href={`/services/${slugify(tag.name)}`}>{tag.name}</Link>
              </li>
            ))}
          </ul>
          <Link className={s.more} href={tour.technology.link.href} data-soft>
            {tour.technology.link.label}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* 2. Growth */}
        <div className={s.station} data-station="growth">
          <p className={`label ${s.amber}`} data-soft>
            {tour.growth.label}
          </p>
          <h2 className={s.title}>
            <Lines lines={tour.growth.lines} />
          </h2>
          <ul className={s.fallbackTags}>
            {tour.growth.tags.map((tag) => (
              <li key={tag.name}>
                <Link href={`/services/${slugify(tag.name)}`}>{tag.name}</Link>
              </li>
            ))}
          </ul>
          <Link className={s.more} href={tour.growth.link.href} data-soft>
            {tour.growth.link.label}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* The gap */}
        <div className={s.station} data-station="gap">
          <p className={`label ${s.dim}`} data-soft>
            {tour.gap.label}
          </p>
          <h2 className={s.title}>
            <Lines lines={tour.gap.lines} />
            <Lines lines={[tour.gap.rest]} className={s.rest} />
          </h2>
          <ul className={s.notes}>
            {tour.gap.sides.map((side) => (
              <li key={side} className="label" data-soft>
                {side}
              </li>
            ))}
          </ul>
        </div>

        {/* 3. One result */}
        <div className={s.station} data-station="impact">
          <p className={`label ${s.amber}`} data-soft>
            {tour.impact.label}
          </p>
          <h2 className={s.title}>
            <Lines lines={tour.impact.lines} />
          </h2>
          <p className={`lede ${s.body}`} data-soft>
            {tour.impact.rest}
          </p>
          <ol className={`label ${s.loop}`}>
            {tour.impact.loop.map((word) => (
              <li key={word} data-soft>
                {word}
              </li>
            ))}
          </ol>
          <ul className={s.promises}>
            {tour.impact.promises.map((promise) => (
              <li key={promise} data-soft>
                {promise}
              </li>
            ))}
          </ul>
        </div>

        {/* 4. Method */}
        <div className={`${s.station} ${s.method}`} data-station="method">
          <p className={`label ${s.amber}`} data-soft>
            {tour.method.label}
          </p>
          <ol className={s.steps}>
            {tour.method.steps.map((step) => (
              <li key={step.numeral} className={s.step} data-step>
                <p className={s.numeral} aria-hidden="true">
                  <span className={s.line}>
                    <span className={s.inner} data-line>
                      {step.numeral}
                    </span>
                  </span>
                </p>
                <h3 className={s.stepTitle}>
                  <span className={s.line}>
                    <span className={s.inner} data-line>
                      {step.title}
                    </span>
                  </span>
                </h3>
                <p className={`lede ${s.body}`} data-soft>
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* 5. Contact */}
        <div className={s.station} data-station="finale">
          <p className={`label ${s.amber}`} data-soft>
            {tour.finale.label}
          </p>
          <h2 className={s.heroTitle}>
            <Lines lines={tour.finale.lines} />
          </h2>
          <Link className="button" href={tour.finale.cta.href} data-soft>
            {tour.finale.cta.label}
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <ul className={s.phones}>
            {site.phones.map((phone) => (
              <li key={phone.href} data-soft>
                <span className={`label ${s.dim}`}>{phone.place}</span>
                <a href={phone.href}>{phone.display}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* The method: a figure for each step, filled as the step passes, and what the client holds at its end */}
        <div className={s.figures} aria-hidden="true">
          {tour.method.steps.map((step) => (
            <div key={step.numeral} className={s.figure} data-figure>
              <p>
                <span data-text={step.numeral}>{step.numeral}</span>
              </p>
              <dl>
                <dt className="label">{tour.method.leave}</dt>
                <dd>{step.leave}</dd>
              </dl>
            </div>
          ))}
        </div>

        {/* The tree, while the R is still structure */}
        {tour.hero.nodes.map((node, index) => (
          <p key={node} className={`label ${s.node} ${index === 0 ? s.root : ''}`} data-tag="node" aria-hidden="true">
            {index === 0 ? node : `<${node} />`}
          </p>
        ))}

        {/* The line that renders it: structure above, surface below */}
        <p className={s.scan} data-tag="scan" aria-hidden="true">
          {tour.hero.scan.map((text) => (
            <span key={text} className="label">
              {text}
            </span>
          ))}
        </p>

        {/* One result: each piece named where it stands */}
        {tour.impact.pieces.map((piece) => (
          <p key={piece} className={`label ${s.node}`} data-tag="piece" aria-hidden="true">
            {piece}
          </p>
        ))}

        {/* Labels that follow the 3D layers and rings */}
        {tour.technology.tags.map((tag) => (
          <Link key={tag.name} href={`/services/${slugify(tag.name)}`} className={s.tag} data-tag="slab">
            <span className="label">{tag.name}</span>
            <small>{tag.items}</small>
            <em aria-hidden="true">Open &rarr;</em>
          </Link>
        ))}
        {tour.growth.tags.map((tag) => (
          <Link key={tag.name} href={`/services/${slugify(tag.name)}`} className={s.tag} data-tag="ring">
            <span className="label">{tag.name}</span>
            <small>{tag.items}</small>
            <em aria-hidden="true">Open &rarr;</em>
          </Link>
        ))}

        {/* Where you are in the tour */}
        <nav className={s.rail} aria-label="Tour stations">
          <ol>
            {tour.rail.map((name, index) => (
              <li key={name} data-index={index}>
                <button type="button" className="label" onClick={() => jump(index)}>
                  <span>{name}</span>
                  <i aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <p className={`label ${s.hint}`} data-hint data-intro>
          <i aria-hidden="true" />
          {tour.hero.hint}
        </p>
      </div>
    </section>
  );
}
