# RenderTree website

A Technology & Growth Company.
Founders: Yassin Hamada and Moazz Mohamed.

Rebuilt from scratch on 31 December 2026. English first; the structure is ready for Arabic.

## Run it

Needs Node.js 22 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` makes the production build.

## Pages

- `/` Home. The tour.
- `/services` Technology and Growth in detail, how the two connect, a worked example, the method.
- `/company` The idea, the gap, who we work with, the two founders.
- `/contact` Two phone lines and what happens after the first call.

An Articles page is planned. It waits for the correct Medium account.

## The tour (home)

The home page is one tall track with one screen pinned inside it. Scrolling does not move down a page. It moves one continuous 3D scene, with no cuts:

1. Start. The three pieces of the R float apart.
2. The first scroll assembles the R.
3. Technology. The Block steps forward and opens into three layers: Software, Business systems, AI and automation.
4. Growth. The Arc comes forward and sends out two rings: reach.
5. One result. The Block and the Arc come home and the Slant drives in along its own edge.
6. Method. The R lies down and the camera flies through the gap between its pieces, one step at a time, I to V.
7. Contact. The R stands back up for the last word.

Each station has one line of text. Details live on the inner pages.

Where things are:

- `components/tour/poses.ts` The tour as a list of poses along the scroll. Change the tour here.
- `components/tour/engine.ts` The metal R, the camera and the light (Three.js).
- `components/tour/Tour.tsx` The pinned screen, the words for each station, and the scroll timeline (GSAP ScrollTrigger).
- `components/Scroll.tsx` Smooth scroll (Lenis) and the reveals used on every page.
- `content/en/site.ts` All copy.

Fallbacks: with `prefers-reduced-motion`, or without WebGL, the home page is a plain page with the flat mark and the same words.

## Brand rules the site follows

From Brand Guidelines v1.1 (kept in the local project folder, not in this public repo).

- Formal mode. Black leads. Amber is the signal.
- Colours: Amber #FFB000, Ink #0B0B0C, Graphite #1E1F22, Slate #6B6E75, Fog #DAD7CF, Paper #F5F3EE.
- Amber goes on ink or is used as a surface. It is never text on paper.
- Type: Geist, with Geist Mono for labels. Sentence case, set left.
- The logo in the navigation and the footer is flat and untouched. On narrow screens the mark is used alone.
- Voice: say what was built and what it changed. Numbers before adjectives. Claim nothing we cannot show.

The metal R in the tour is graphic language built from the three shapes of the mark, not the logo. It turns in 3D. This is a decision the founders confirmed on 31 December 2026 and it should be written into the next version of the guidelines.

The SVGs in `brand/logo` were taken from the vector artwork inside the guidelines PDF. Replace them with the original files when they are added.

## Checked, and not checked

Checked: production build, every station of the tour on desktop and phone-size screens, the inner pages, and the reduced-motion path. All of this on a software renderer.

Not checked yet: frame rate on real phones and laptops. Test on the founders' phones before calling the tour finished.

## Not here yet

- Articles page.
- Arabic version and RTL. The CSS uses logical properties so it can flip.
- A contact form. It needs an email address or a backend first.
- Custom icon set.
- Email address, domain, founder titles and portraits, client results.
