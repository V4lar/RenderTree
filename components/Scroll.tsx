'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/**
 * Site-wide motion: one smooth scroll and one set of reveals for every page.
 *
 * Lenis runs on the GSAP ticker, so the scroll, the reveals and the tour share one clock.
 * Markup hooks:
 *   data-reveal="lines"   lines rise from behind a mask (wrap each line in .mask > span)
 *   data-reveal="rise"    one element rises into place
 *   data-reveal="build"   a panel is wiped up from the ground
 *   data-reveal="draw"    a rule or bar draws from its start edge
 *   data-reveal-group     children rise in sequence
 * With prefers-reduced-motion none of this runs and the page is simply static.
 */
export function Scroll() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.remove('js-motion');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    // A calm scroll. Each wheel step moves the page less, the page eases towards where it is going,
    // and one hard flick cannot throw the page further than a screen and a bit: the site never runs away.
    const lenis = new Lenis({
      lerp: 0.07,
      wheelMultiplier: 0.72,
      touchMultiplier: 0.9,
      anchors: true,
      virtualScroll: (data) => {
        const limit = window.innerHeight * 0.22;
        data.deltaY = Math.max(-limit, Math.min(limit, data.deltaY));
        return true;
      },
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((element, index) => {
        const lines = element.querySelectorAll('.mask > span');
        gsap.to(lines, {
          y: 0,
          duration: 1.15,
          ease: 'power4.out',
          stagger: 0.09,
          delay: element.hasAttribute('data-first') ? 0.15 + index * 0.05 : 0,
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
        // Then each line is rendered: outline first, filled by a sweep.
        gsap.to(lines, {
          '--r': 1,
          duration: 1.1,
          ease: 'power2.inOut',
          stagger: 0.16,
          delay: (element.hasAttribute('data-first') ? 0.15 + index * 0.05 : 0) + 0.45,
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });

      // Drawings draw themselves, one line after another, then their solid parts arrive.
      gsap.utils.toArray<SVGElement>('[data-drawing]').forEach((drawing) => {
        const strokes = drawing.querySelectorAll('path[pathLength]');
        const trigger = { trigger: drawing, start: 'top 90%', once: true };
        gsap.to(strokes, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut', stagger: 0.07, scrollTrigger: trigger });
        gsap.to(drawing.querySelectorAll('[data-drawing-fill]'), {
          opacity: 1,
          duration: 0.5,
          delay: 0.5 + strokes.length * 0.07,
          scrollTrigger: trigger,
        });
      });

      // The band: two rows of large type that pass each other as the page moves.
      gsap.utils.toArray<HTMLElement>('[data-band]').forEach((row) => {
        const forward = row.dataset.band === '1';
        gsap.fromTo(
          row,
          { xPercent: forward ? -28 : 0 },
          {
            xPercent: forward ? 0 : -28,
            ease: 'none',
            scrollTrigger: { trigger: row.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="rise"]').forEach((element) => {
        gsap.fromTo(
          element,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            delay: element.hasAttribute('data-first') ? 0.45 : 0,
            // What a page opens with always arrives, even when it sits at the very foot of the first screen.
            scrollTrigger: { trigger: element, start: element.hasAttribute('data-first') ? 'top 130%' : 'top 90%', once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
        gsap.fromTo(
          group.children,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: 'top 86%', once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="build"]').forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="draw"]').forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: element, start: 'top 92%', once: true },
          },
        );
      });

      // Large shapes drift a little slower than the page.
      gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((element) => {
        gsap.fromTo(
          element,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });
    });

    root.classList.add('motion-ready');
    // A new page opens at its top, or at the part its address names. The smooth scroll keeps its own
    // position, so it has to be told as well: left alone, it carries the last page's position over.
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    const named = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
    ScrollTrigger.refresh();
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(named ?? 0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, named ? named.getBoundingClientRect().top + window.scrollY : 0);
    }
    ScrollTrigger.update();

    return () => context.revert();
  }, [pathname]);

  return null;
}
