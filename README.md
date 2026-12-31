# RenderTree website

A Technology & Growth Company.
Founders: Yassin Hamada and Moazz Mohamed.

Status on 31 December 2026: the English homepage exists as a static frame. No motion and no 3D yet.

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
components/     Logo and Mark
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

The three pieces of the hero R carry `data-piece="block"`, `"arc"` and `"slant"`, and their container carries `data-r-stage`. The motion and 3D layer will take over from there.

## Working decisions, to be confirmed by the founders

- Piece meanings follow the guidelines: Block is Technology, Arc is Growth, Slant is movement and the result.
- Sections alternate between ink and paper only. No amber flood on the site.
- The official logo stays flat in the header. The metallic R will be treated as graphic language, front-facing, gaps kept.
- Arabic typeface: IBM Plex Sans Arabic, from Brand Identity Round 01.

## Not here yet

- Motion: GSAP, ScrollTrigger, Lenis.
- The metallic 3D R (Three.js).
- Services, Articles, Company and Contact pages.
- Arabic version and RTL. The CSS already uses logical properties so it can flip.
- Custom icon set and moodboard.
- Email address, domain, founder titles and portraits, client results.
