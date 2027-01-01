'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { TourPlan } from '@/content/en/tours';
import { Blocks } from './blocks';
import s from './service-tour.module.css';

export type TourStep = { title: string; body: string };

type View = { x: number; y: number; rx: number; ry: number; scale: number };

// Where the camera stands at each step. The first view is from far and to the side: the plan.
// The second comes close and square on: inside the thing. The third steps back to let the second window in.
// The last settles, almost level: finished.
const VIEWS: Record<'tall' | 'wide', View[]> = {
  tall: [
    { x: 0, y: 2, rx: 10, ry: -26, scale: 0.86 },
    { x: 0, y: -3, rx: 0, ry: 0, scale: 1.12 },
    { x: -24, y: 0, rx: 4, ry: 16, scale: 0.92 },
    { x: 0, y: 0, rx: 2, ry: -9, scale: 1 },
  ],
  wide: [
    { x: 0, y: 2, rx: 12, ry: -20, scale: 0.84 },
    { x: 0, y: -2, rx: 0, ry: 0, scale: 1.04 },
    { x: -9, y: -3, rx: 5, ry: 11, scale: 0.88 },
    { x: 0, y: 0, rx: 2, ry: -6, scale: 0.98 },
  ],
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * The tour of one service. The thing being made stays in the middle of the screen (a phone, a browser, a system
 * window or a board) and the scroll takes you through it: each step changes what is on its screen, draws it as
 * structure, fills it in, and moves the camera. Without motion the steps are listed and the screens shown complete.
 */
export function ServiceTour({ steps, plan, label, hint }: { steps: TourStep[]; plan: TourPlan; label: string; hint: string }) {
  const trackRef = useRef<HTMLElement>(null);
  const views = VIEWS[plan.shell === 'phone' ? 'tall' : 'wide'];

  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const count = steps.length;
    const total = count + 0.3;
    track.style.setProperty('--screens', (count * 1.25 + 1).toFixed(2));
    track.classList.add(s.live);

    const rig = track.querySelector<HTMLElement>('[data-rig]') as HTMLElement;
    const devices = Array.from(track.querySelectorAll<HTMLElement>('[data-device]'));
    const words = Array.from(track.querySelectorAll<HTMLElement>('[data-words]'));
    const marks = Array.from(track.querySelectorAll<HTMLElement>('[data-mark]'));
    const pages = devices.map((device) => device.querySelectorAll('[data-page]').length);
    let last = -1;

    const render = (progress: number) => {
      const u = progress * total;
      const index = Math.min(count - 1, Math.floor(u));
      const within = index === count - 1 ? clamp01(u - index) : u - index;

      devices.forEach((device, i) => {
        // A screen builds over the first four fifths of its step, then holds so it can be read.
        const built = clamp01((u - i - 0.05) / 0.78);
        const arrives = i === 0 ? 1 : clamp01((u - (i - 0.07)) / 0.14);
        const leaves = i === count - 1 ? 0 : clamp01((u - (i + 0.93)) / 0.14);
        device.style.setProperty('--p', built.toFixed(4));
        device.style.opacity = (arrives * (1 - leaves)).toFixed(3);
        device.style.visibility = arrives * (1 - leaves) > 0.01 ? 'visible' : 'hidden';
        if (pages[i] > 1) device.style.setProperty('--page', String(Math.min(pages[i] - 1, Math.floor(built * pages[i] * 0.999))));
      });

      // The camera holds its view through a step, drifting a little, and moves on in the last fifth.
      const from = views[index % views.length];
      const to = views[Math.min(count - 1, index + 1) % views.length];
      const move = index === count - 1 ? 0 : smooth(clamp01((within - 0.8) / 0.2));
      const drift = (within - 0.5) * 5;
      rig.style.transform =
        `translate3d(${mix(from.x, to.x, move).toFixed(2)}%, ${mix(from.y, to.y, move).toFixed(2)}%, 0) ` +
        `rotateX(${mix(from.rx, to.rx, move).toFixed(2)}deg) rotateY(${(mix(from.ry, to.ry, move) + drift).toFixed(2)}deg) ` +
        `scale(${mix(from.scale, to.scale, move).toFixed(3)})`;

      marks.forEach((mark, i) => mark.style.setProperty('--s', clamp01(u - i).toFixed(3)));
      words.forEach((word, i) => word.style.setProperty('--r', i === index ? clamp01(within * 3).toFixed(3) : i < index ? '1' : '0'));
      if (index !== last) {
        last = index;
        track.dataset.active = String(index);
        words.forEach((word, i) => word.toggleAttribute('data-on', i === index));
        marks.forEach((mark, i) => mark.toggleAttribute('data-on', i === index));
      }
    };

    // Where we are in the tour is read straight from the page on every frame, not from a measurement taken once.
    // A measurement can go stale when the page before this one was a different height; this cannot.
    let shown = -1;
    const tick = () => {
      const box = track.getBoundingClientRect();
      const span = box.height - window.innerHeight;
      const progress = span > 0 ? clamp01(-box.top / span) : 0;
      if (Math.abs(progress - shown) < 0.0002) return;
      shown = progress;
      render(progress);
    };
    gsap.ticker.add(tick);
    tick();
    // The page is now taller than it was: everything below the tour has to be measured again.
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tick);
      track.classList.remove(s.live);
      rig.style.transform = '';
      devices.forEach((device) => device.removeAttribute('style'));
    };
  }, [steps.length, views]);

  return (
    <section ref={trackRef} className={s.track} aria-label={label} data-active="0" data-shell={plan.shell}>
      <div className={s.stage}>
        <p className={`label ${s.heading}`}>{label}</p>

        <ol className={s.steps}>
          {steps.map((step, index) => (
            <li key={step.title} className={s.words} data-words data-on={index === 0 ? '' : undefined}>
              <p className={`label ${s.count}`}>
                {String(index + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
              </p>
              <h3 className={s.title}>
                <span data-text={step.title}>{step.title}</span>
              </h3>
              <p className={s.body}>{step.body}</p>
            </li>
          ))}
        </ol>

        <div className={s.world} aria-hidden="true">
          <div className={s.rig} data-rig>
            {plan.screens.map((screen, index) => (
              <div key={index} className={s.device} data-device style={{ '--page': 0 } as CSSProperties}>
                <div className={`${s.shell} ${s[plan.shell]}`}>
                  <div className={s.chrome}>
                    <i />
                    <i />
                    <i />
                    <span>{plan.name}</span>
                  </div>
                  <div className={`${s.screen} ${screen.look}`}>
                    <div className={s.pages}>
                      {screen.pages.map((page, at) => (
                        <div key={at} className={s.page} data-page>
                          <Blocks blocks={page} from={at / screen.pages.length} span={0.74 / screen.pages.length} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {screen.side && (
                  <div className={`${s.side} solid`}>
                    <p className={s.sideTitle}>{screen.side.title}</p>
                    <Blocks blocks={screen.side.blocks} from={0.42} span={0.3} />
                    <i className={s.wire} />
                  </div>
                )}
                <p className={`label ${s.caption}`}>
                  {String(index + 1).padStart(2, '0')} {steps[index]?.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ol className={s.rail} aria-hidden="true">
          {steps.map((step, index) => (
            <li key={step.title} data-mark data-on={index === 0 ? '' : undefined}>
              <span className="label">{step.title}</span>
            </li>
          ))}
        </ol>
        <p className={`label ${s.hint}`} aria-hidden="true">
          {hint}
        </p>
      </div>
    </section>
  );
}
