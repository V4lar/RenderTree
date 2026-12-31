'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import type { AnchorName, Stage } from './stage';

/**
 * Everything that moves.
 *
 * - Lenis smooths the scroll and runs on the GSAP ticker, so scroll, reveals and the R share one clock.
 * - Reveals are driven by data attributes in the markup: data-intro, data-reveal, data-reveal-group.
 * - The metallic R (Three.js) loads only on wide screens with WebGL. Narrow screens keep the flat
 *   mark and assemble it in 2D. With prefers-reduced-motion nothing here runs at all: the page is
 *   the static frame, R assembled.
 */

const WIDE = '(min-width: 761px) and (min-height: 600px)';
const ANCHORS: AnchorName[] = ['hero', 'technology', 'growth', 'impact', 'method', 'contact'];

function hasWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    return Boolean(probe.getContext('webgl2') || probe.getContext('webgl'));
  } catch {
    return false;
  }
}

export function Motion() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.remove('js-motion');
      return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);

    let disposed = false;
    let stage: Stage | null = null;
    const cleanups: Array<() => void> = [];

    // 1. One clock.
    const lenis = new Lenis({ lerp: 0.09, anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
      stage?.update(lenis.scroll);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    cleanups.push(() => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    });

    const context = gsap.context(() => {
      // 2. Hero, on load.
      gsap.set('[data-intro]', { visibility: 'visible' });
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro.from('[data-intro="bar"]', { y: -24, autoAlpha: 0, duration: 0.9 }, 0.1);
      intro.from('[data-intro="rise"]', { y: 36, autoAlpha: 0, duration: 1, stagger: 0.09 }, 0.35);

      document.fonts.ready.then(() => {
        if (disposed) return;
        context.add(() => {
          SplitText.create('[data-intro="lines"]', {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, { yPercent: 112, duration: 1.15, ease: 'power4.out', stagger: 0.1, delay: 0.15 });
            },
          });

          // 3. Headings come up from behind a mask, line by line.
          gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((element) => {
            SplitText.create(element, {
              type: 'lines',
              mask: 'lines',
              autoSplit: true,
              onSplit(self) {
                return gsap.from(self.lines, {
                  yPercent: 112,
                  duration: 1.05,
                  ease: 'power4.out',
                  stagger: 0.08,
                  scrollTrigger: { trigger: element, start: 'top 86%', once: true },
                });
              },
            });
          });
        });
      });

      // 4. Ink panels are built from the ground up.
      gsap.utils.toArray<HTMLElement>('[data-reveal="build"]').forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          },
        );
      });

      // 5. A bar that draws from the start edge.
      gsap.utils.toArray<HTMLElement>('[data-reveal="draw"]').forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.1,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: element, start: 'top 92%', once: true },
          },
        );
      });

      // 6. Single elements and groups rise into place.
      gsap.utils.toArray<HTMLElement>('[data-reveal="rise"]').forEach((element) => {
        gsap.from(element, {
          y: 40,
          autoAlpha: 0,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
        gsap.from(group.children, {
          y: 56,
          autoAlpha: 0,
          duration: 0.95,
          ease: 'power3.out',
          stagger: 0.09,
          scrollTrigger: { trigger: group, start: 'top 86%', once: true },
        });
      });
    });
    cleanups.push(() => context.revert());

    const wide = window.matchMedia(WIDE).matches;
    const canvas = canvasRef.current;
    const track = document.querySelector<HTMLElement>('[data-r-track]');
    const found = ANCHORS.map((name) => document.querySelector<HTMLElement>(`[data-r-anchor="${name}"]`));

    if (wide && canvas && track && found.every(Boolean) && hasWebGL()) {
      // 7. The metallic R. Loaded on demand so narrow screens never download Three.js.
      import('./stage')
        .then(({ createStage }) => {
          if (disposed) return;
          const anchors = Object.fromEntries(ANCHORS.map((name, index) => [name, found[index]])) as Record<
            AnchorName,
            HTMLElement
          >;
          const created = createStage(canvas, anchors, track);
          stage = created;
          root.classList.add('r-live');

          const state = { intro: 1 };
          created.setIntro(1);
          created.update(lenis.scroll);
          const fade = gsap.to(canvas, { autoAlpha: 1, duration: 0.8, ease: 'power2.out' });
          const settle = gsap.to(state, {
            intro: 0,
            duration: 1.9,
            ease: 'power3.out',
            delay: 0.1,
            onUpdate: () => created.setIntro(state.intro),
          });

          const onResize = () => created.resize();
          const onPointer = (event: PointerEvent) =>
            created.setPointer((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
          window.addEventListener('resize', onResize);
          window.addEventListener('pointermove', onPointer, { passive: true });

          cleanups.push(() => {
            fade.kill();
            settle.kill();
            window.removeEventListener('resize', onResize);
            window.removeEventListener('pointermove', onPointer);
            root.classList.remove('r-live');
            stage = null;
            created.dispose();
          });
        })
        .catch(() => {
          // No 3D: the flat mark stays in place. Nothing else to do.
        });
    } else {
      // 8. Narrow screens: the flat mark assembles in 2D, once, on load.
      const pieces = gsap.utils.toArray<SVGPathElement>('[data-r-anchor="hero"] [data-piece]');
      if (pieces.length === 3) {
        const offsets = [
          { x: -16, y: 8 },
          { x: 12, y: -14 },
          { x: 18, y: 16 },
        ];
        const assemble = gsap.from(pieces, {
          x: (index: number) => offsets[index].x,
          y: (index: number) => offsets[index].y,
          autoAlpha: 0,
          duration: 1.5,
          ease: 'power3.out',
          stagger: 0.12,
          delay: 0.2,
        });
        cleanups.push(() => assemble.revert());
      }
    }

    root.classList.add('motion-ready');

    return () => {
      disposed = true;
      cleanups.reverse().forEach((cleanup) => cleanup());
      root.classList.remove('motion-ready');
    };
  }, []);

  return <canvas ref={canvasRef} className="r-canvas" aria-hidden="true" />;
}
