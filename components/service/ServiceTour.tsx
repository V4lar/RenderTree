'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SceneView } from './SceneView';
import type { Scene } from './scenes';
import s from './service-tour.module.css';

export type TourStep = { title: string; body: string; scene: Scene };

// Where the route runs through each station, as a share of the stage height. It steps up and down a little,
// like the branches in the opening of the home page.
const LEVELS = [0.875, 0.835, 0.895, 0.85, 0.88];
// Scroll is counted in screens. The first station is drawn before the route starts moving, and the last one is held.
const OPENING = 0.75;
const CLOSING = 0.4;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/**
 * The tour of one service: a route that runs from left to right, one station per step of the work.
 * Scrolling moves along the route. Each station's drawing is drawn as you arrive, then filled in.
 * Without motion (reduced motion, or no script) the stations are simply stacked and fully drawn.
 */
export function ServiceTour({ steps, label, hint }: { steps: TourStep[]; label: string; hint: string }) {
  const trackRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const count = steps.length;
    const total = OPENING + (count - 1) + CLOSING;
    track.style.setProperty('--screens', String(total + 1));
    track.classList.add(s.live);

    const strip = track.querySelector<HTMLElement>('[data-strip]') as HTMLElement;
    const panels = Array.from(track.querySelectorAll<HTMLElement>('[data-panel]'));
    const svg = track.querySelector<SVGSVGElement>('[data-route]') as SVGSVGElement;
    const ground = svg.querySelector<SVGPathElement>('[data-ground]') as SVGPathElement;
    const line = svg.querySelector<SVGPathElement>('[data-line]') as SVGPathElement;
    const traveller = svg.querySelector<SVGRectElement>('[data-traveller]') as SVGRectElement;
    const nodes = Array.from(svg.querySelectorAll<SVGRectElement>('[data-node]'));

    let view = 1;
    let length = 1;
    let samples: { x: number; y: number; l: number }[] = [];
    let progress = 0;

    // The route is laid out in real pixels, so its line and its square keep their proportions on any screen.
    const lay = () => {
      view = window.innerWidth;
      const height = strip.offsetHeight;
      const width = view * count;
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      const at = panels.map((_, i) => ({ x: (i + 0.5) * view, y: Math.round(LEVELS[i % LEVELS.length] * height) }));
      let d = `M0 ${at[0].y}H${at[0].x}`;
      for (let i = 1; i < at.length; i += 1) {
        const turn = at[i - 1].x + view * 0.5;
        d += `H${turn}V${at[i].y}H${at[i].x}`;
      }
      d += `H${width}`;
      ground.setAttribute('d', d);
      line.setAttribute('d', d);
      length = line.getTotalLength();
      line.style.strokeDasharray = `${length}`;
      samples = [];
      for (let i = 0; i <= 600; i += 1) {
        const l = (length * i) / 600;
        const point = line.getPointAtLength(l);
        samples.push({ x: point.x, y: point.y, l });
      }
      nodes.forEach((node, i) => {
        node.setAttribute('x', String(at[i].x - 6));
        node.setAttribute('y', String(at[i].y - 6));
      });
      panels.forEach((panel, i) => panel.style.setProperty('--level', `${(LEVELS[i % LEVELS.length] * 100).toFixed(2)}%`));
    };

    // The first point on the route at or past a given x.
    const reach = (x: number) => {
      let low = 0;
      let high = samples.length - 1;
      while (low < high) {
        const mid = (low + high) >> 1;
        if (samples[mid].x < x) low = mid + 1;
        else high = mid;
      }
      return samples[low];
    };

    const render = () => {
      const u = progress * total;
      // The route does not slide at one speed. It rests at each station, then moves on: time to read, then travel.
      const raw = Math.min(count - 1, Math.max(0, u - OPENING));
      const whole = Math.floor(raw);
      const part = clamp01((raw - whole - 0.24) / 0.52);
      const travel = whole + part * part * (3 - 2 * part);
      strip.style.transform = `translate3d(${(-travel * view).toFixed(1)}px, 0, 0)`;
      panels.forEach((panel, i) => {
        const drawn = i === 0 ? clamp01(u / OPENING) : clamp01((raw - (i - 0.62)) / 0.72);
        panel.style.setProperty('--p', drawn.toFixed(4));
        panel.style.setProperty('--o', (i - travel).toFixed(4));
      });
      // The square leads: it sits at the station while you are there and runs ahead between stations.
      let head = view * 0.5 + travel * view;
      if (u < OPENING) head = view * (0.06 + 0.44 * (u / OPENING));
      else if (u > OPENING + count - 1) head += view * 0.5 * clamp01((u - OPENING - (count - 1)) / CLOSING);
      const point = reach(head);
      line.style.strokeDashoffset = `${(length - point.l).toFixed(1)}`;
      traveller.setAttribute('x', (point.x - 7).toFixed(1));
      traveller.setAttribute('y', (point.y - 7).toFixed(1));
      nodes.forEach((node, i) => node.classList.toggle(s.passed, head >= (i + 0.5) * view - 2));
      track.dataset.active = String(Math.round(travel));
    };

    lay();
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        progress = self.progress;
        render();
      },
      onRefresh: (self) => {
        progress = self.progress;
        lay();
        render();
      },
    });
    render();
    ScrollTrigger.refresh();

    return () => {
      trigger.kill();
      track.classList.remove(s.live);
      strip.style.transform = '';
    };
  }, [steps.length]);

  return (
    <section ref={trackRef} className={s.track} aria-label={label} data-active="0" style={{ '--count': steps.length } as CSSProperties}>
      <div className={s.stage}>
        <p className={`label ${s.heading}`}>{label}</p>
        <div className={s.strip} data-strip>
          <svg className={s.route} data-route aria-hidden="true" focusable="false">
            <path data-ground className={s.ground} />
            <path data-line className={s.line} />
            {steps.map((step) => (
              <rect key={step.title} data-node className={s.node} width="12" height="12" />
            ))}
            <rect data-traveller className={s.traveller} width="14" height="14" />
          </svg>
          {steps.map((step, index) => (
            <article key={step.title} className={s.panel} data-panel>
              <p className={s.ghost} aria-hidden="true">
                {index + 1}
              </p>
              <div className={s.words}>
                <p className={`label ${s.count}`}>
                  {String(index + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                </p>
                <h3 className={s.title}>
                  <span data-text={step.title}>{step.title}</span>
                </h3>
                <p className={s.body}>{step.body}</p>
              </div>
              <div className={s.scene}>
                <SceneView scene={step.scene} />
              </div>
              <p className={`label ${s.station}`} aria-hidden="true">
                {step.title}
              </p>
            </article>
          ))}
        </div>
        <p className={`label ${s.hint}`} aria-hidden="true">
          {hint}
        </p>
      </div>
    </section>
  );
}
