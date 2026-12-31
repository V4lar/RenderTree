# RenderTree website

A Technology & Growth Company.
Founders: Yassin Hamada and Moazz Mohamed.

Status on 31 December 2026: the English homepage is built, with smooth scroll, reveals and the metallic 3D R. Inner pages and Arabic are not built yet.

Branches: `main` holds the static frame. `motion` adds the motion layer and is waiting for the founders' review.

## Run it

Needs Node.js 22 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000.

`npm run build` makes the production build. It passes as delivered.

`node_modules` and `.next` are not in this folder on purpose. This folder sits inside OneDrive, and `npm install` adds a very large number of small files that OneDrive will try to sync. Either pause OneDrive sync for this folder, or move the project out of OneDrive once it is on GitHub.

## What is here

```
README.md
brand/
  logo/         mark and lockup SVGs, app icon
  tokens/       colours.json, type.json, spacing.json
  icons/        empty, for the custom icon set
  guidelines/   Brand Guidelines v1.1, Company Profile, Brand Identity Round 01
  moodboard/    empty, for the reference sites
app/            Next.js source (App Router, TypeScript)
components/     Logo, Mark and Piece
  motion/       Motion.tsx (scroll, reveals) and stage.ts (the metallic R)
content/
  en/home.ts    all homepage copy
  ar/           empty, for the Arabic copy
public/
```

## Brand rules the site follows

All from Brand Guidelines v1.1. The PDF in `brand/guidelines` is the authority.

- The site is in formal mode. Black leads. Amber is the signal.
- Colours: Amber #FFB000, Ink #0B0B0C, Graphite #1E1F22, Slate #6B6E75, Fog #DAD7CF, Paper #F5F3EE.
- Amber goes on ink or is used as a surface. It is never text on paper.
- Type: Geist for everything, Geist Mono for labels. Sentence case, set left.
- The logo is used as supplied. No stretch, rotation, recolour, outline, shadow or closed gaps.
- Layout takes its proportions from the mark: stem 30, gap 6, field 56.
- Voice: say what was built and what it changed. Numbers before adjectives. One idea per sentence. Claim nothing we cannot show.

## Where the logo files came from

The SVGs in `brand/logo` were taken from the vector artwork inside the Brand Guidelines v1.1 PDF, not redrawn. The mark is exact: it sits on a 92 by 100 grid. The wordmark is the outline from page 4 of the PDF.

The original SVGs are in the Obsidian vault on Moazz's Mac. When they are added to `brand/logo`, replace these files and `components/logo-paths.ts` from them.

## Homepage sections

1. Hero: the R, the line, one call to action.
2. Technology: three groups of services.
3. Growth: three groups of services.
4. Impact: the gap, then the loop that closes it.
5. Method: steps I to V.
6. Experience: the founders' earlier work. Client stories are left out until there are real results to show.
7. Contact: two phone numbers.

## Motion

Stack: GSAP with ScrollTrigger and SplitText, Lenis, Three.js. Lenis runs on the GSAP ticker, so the scroll, the reveals and the R share one clock.

The R is three extruded metal pieces on one fixed canvas above the page. One world unit is one CSS pixel, so a docked piece lines up with its slot in the layout. Slots are the elements with `data-r-anchor`.

What the R does down the page:

1. Hero: the pieces start apart. The first scroll assembles them while the hero holds still.
2. Technology: the Block docks in the Technology panel. The other two leave.
3. Growth: the Arc docks in the Growth panel.
4. Impact: the Slant docks beside the statement.
5. Method: the R comes back together, in dark metal because the surface is paper.
6. Contact: the R re-forms in amber on ink.

The pieces never rotate. They move by offset and depth. Reflections move with the scroll and the pointer.

Markup hooks for reveals: `data-intro` (hero, on load), `data-reveal="lines"` (headings, line by line from behind a mask), `data-reveal="build"` (ink panels wipe up), `data-reveal="draw"`, `data-reveal="rise"`, and `data-reveal-group` (children in sequence).

Fallbacks:

- Screens narrower than 761 px or shorter than 600 px: no Three.js is downloaded. The flat mark assembles in 2D on load and the flat pieces sit in the slots.
- No WebGL: same as above.
- `prefers-reduced-motion`: nothing moves. The page is the static frame with the R assembled.

Checked so far: production build, desktop and phone-size screenshots at each stage of the scroll, and the reduced-motion path. Rendering was checked on a software renderer only. Frame rate on real phones and laptops has not been measured yet.

## Working decisions, to be confirmed by the founders

- Piece meanings follow the guidelines: Block is Technology, Arc is Growth, Slant is movement and the result.
- Sections alternate between ink and paper only. No amber flood on the site.
- The official logo stays flat in the header. The metallic R will be treated as graphic language, front-facing, gaps kept.
- Arabic typeface: IBM Plex Sans Arabic, from Brand Identity Round 01.

## Not here yet

- Frame-rate testing on the founders' phones and a mid-range laptop.
- A lighter 3D set for phones, if the founders want the metal R there too.
- Services, Articles, Company and Contact pages.
- Arabic version and RTL. The CSS already uses logical properties so it can flip.
- Custom icon set and moodboard.
- Email address, domain, founder titles and portraits, client results.
