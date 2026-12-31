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

- `/` Home. The tour, then the two sides (Technology and Growth) in two equal columns.
- `/services` Technology and Growth in detail, how the two connect, a worked example, the method.
- `/services/<group>/<service>` Thirteen pages, one per service: its tour, then what you get, an example and where it meets the other side.
- `/services/<group>` Six pages, one per group of services (software, business-systems, ai-and-automation, strategy-and-brand, creative-and-production, marketing). Each service on the page has its own section: what it is, a four-step tour of how it runs, what you get, an example, and where it meets the other side.
- `/company` The idea, the gap, who we work with, the two founders.
- `/contact` Two phone lines and what happens after the first call. A contact form replaces the phone lines once its email settings exist (below).

An Articles page is planned. It waits for the correct Medium account.

## The tour (home)

The home page is one tall track with one screen pinned inside it. Scrolling does not move down a page. It moves one continuous 3D scene, with no cuts:

1. Start. The R is a wireframe: three pieces of bare structure hanging from a tree of nodes. This is the render tree, the unseen.
2. The first scroll renders it. A line rises through the pieces and turns structure into metal while they close into the R. Two words ride the line: unseen, what we build, above it; seen, what we grow, below it.
3. The mark. The R turns to face you and the T lights up in the space between the shapes.
4. Technology. The Block steps forward and opens into three layers. Each layer has a drawing etched on it (an application window, a table, an automation flow) and its services beside it.
5. Growth. The Arc comes forward and sends out two rings and three plates. Each plate has a drawing etched on it (a brand sheet, a video edit, a campaign chart) and its services beside it. Same treatment as Technology, on purpose.
6. The gap. The Block and the Arc stand apart in poor light. Technology and marketing, bought separately.
7. One result. They come home and the Slant drives in along its own edge. Each piece is named where it stands: the system, the campaign, the report.
8. Method. The R lies down and the camera flies through the gap between its pieces, one step at a time, I to V.
9. Contact. The R stands back up for the last word.

Behind the metal there is a large figure per station (01, 02, 1), the mark's own grid as faint lines, and dust in the air, so the dark is never flat.

Each station has one line of text. Details live on the inner pages.

### Service tours

Each of the thirteen services has its own page, `/services/<group>/<service>`, and its own tour: a route that runs from left to right with one station per step of the work. Scrolling moves along the route, rests at each station, and draws that station's picture as you arrive: first as lines, then filled in.

- `components/service/ServiceTour.tsx` the route, the stations and the scroll.
- `components/service/scenes.ts` eleven kinds of picture (a list, a phone or browser or system screen, a flow, a table, a chart, a calendar, a storyboard, a brand sheet, a monitor, a choice, a handover). Each step of each service picks one and gives it its own words, in `content/en/services.ts`.
- With reduced motion or no script, the stations are stacked down the page, fully drawn.

In the home tour, the three Technology layers and the three Growth plates can be clicked, as well as their labels. They open the group page; each service on a group page has a "Take the tour" button.

### Service detail

All the copy for the service pages is in `content/en/services.ts`. Every block that names a service opens its page: the labels beside the 3D layers and plates in the tour, the rows in the two-sides section on the home page, and the groups and rows on the Services page.

- `example` lines are illustrations and the page says so. They are not client work.
- `proof` is an empty list on every group. When there is a real, named, permitted quote or case, add it there and a section appears on that page. Nothing shows while it is empty.

### Contact form

`components/ContactForm.tsx` posts to `app/api/contact/route.ts`, which sends the message by email through Resend (resend.com). It is off until these are set in the hosting dashboard (Vercel: Project, Settings, Environment Variables), followed by a redeploy:

- `RESEND_API_KEY` the key from the Resend account
- `CONTACT_TO` the address that receives the messages
- `CONTACT_FROM` optional: the sender, on a domain verified in Resend

Without the first two, the contact page shows the phone lines as before and the route answers 503. Not tested: a real send. It was only run with a made-up key, which correctly ends in the "not sent, call instead" message.

### One idea, carried through: structure first, then surface

The company name is the step where a browser turns code into a picture. The site uses that one idea everywhere, and nothing else decorative:

- Boot screen (first visit in a session, about 1.7 seconds, covers the 3D scene loading): the five steps a browser takes, Parse, Style, Render tree, Layout, Paint. The third lights up in amber.
- The R starts as a wireframe and is rendered into metal by a rising line.
- Type is rendered the same way. A heading arrives as an outline, then a sweep fills it. In the opening, "Build the unseen." stays an outline until the first scroll. Any element with a `data-text` attribute gets this treatment; `--r` runs from 0 (outline) to 1 (solid). See `app/globals.css`.
- The six service drawings draw themselves line by line when they come into view.
- After the tour, a band of large type: the three Technology groups in outline, the three Growth groups in solid, passing each other as the page moves.

The six drawings live in `components/drawings.ts` as plain path data on a 96 grid. The tour etches them on the metal and the pages draw them as SVG (`components/Drawing.tsx`), so both sides of the company share one set. Rule for any change: Technology and Growth get the same weight. Three drawings each, the same size, the same place in the layout.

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

The metal R in the tour is graphic language built from the three shapes of the mark, not the logo. It turns in 3D. Moazz confirmed this on 31 December 2026. It should be written into the next version of the guidelines.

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
