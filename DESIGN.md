# Statix — Design system: "Die Trainertafel"

The landing page is built as a **coach's tactic board**. A handball coach draws
plays on a magnetic board: the court with its 6‑m and 9‑m arcs, player magnets
with jersey numbers, marker arrows, quick hand‑written notes. Statix turns that
analog ritual into live data — so the marketing surface *is* the board.

This file owns durable visual rules for the landing page and any surface that
adopts the world. Product facts live in `PRODUCT.md`. Two surfaces adopt the
world in their own register: the `ratgeber` guides as **Read** and the
`funktionen` pages as **Detail** — see the two sections below.

## THESIS

Statix is the coach's tactic board that keeps score. The page refuses the
generic dark‑SaaS arrangement (gradient headline, radial‑blob glows,
glassmorphism cards, faux‑browser screenshot chrome) and instead reads like a
real board: chalk court lines, marker ink, jersey numbers, magnets and arrows,
alternating between the dark **court** and warm **paper** grounds.

## Grounds (the two sides of the board)

Light‑dominant page (bright hall is the primary scene); the dark court is used
for signature/immersive bands in a deliberate rhythm.

- **Paper** — warm clipboard off‑white, the primary reading ground. Faint paper
  grain, ink text. Sections: showcase, tournament, collaboration, features,
  pros, faq, contact.
- **Court** — deep desaturated blue‑green playing floor, the dark signature
  ground. Chalk‑white court markings, marker accents. Sections: hero, stats
  scoreboard, AI, live‑ticker, newsletter, final CTA.

Rhythm: court → court(scoreboard) → paper → court → paper → court → paper ×4 →
court → paper → court. Never more than two courts in a row except the
hero+scoreboard unit.

## Color tokens (HSL triplets, in `app/globals.css`)

| role | token | value | use |
|---|---|---|---|
| Paper ground | `--paper` | `40 33% 96%` | primary light surface |
| Paper panel | `--paper-2` | `38 30% 92%` | inset panels, table zebra |
| Ink | `--ink` | `222 24% 13%` | text on paper |
| Court ground | `--court` | `199 46% 12%` | primary dark surface |
| Court panel | `--court-2` | `200 42% 17%` | cards/panels on court |
| Court line | `--chalk` | `0 0% 100%` | court markings, text on court (use ≤ full alpha) |
| Marker (primary) | `--primary` | `22 92% 52%` | CTAs, "your team", key figures, kicker underline |
| Opponent (secondary) | `--secondary` | `221 83% 53%` | opponent, second data series, second marker |
| Whistle/positive | `--success` | `142 55% 42%` | available/positive states |

Orange is the coach's marker and carries the accent role at page scale (CTAs,
your‑team magnets, headline underlines, key numbers). Blue is the opponent /
second series — it always means "the other side", never decoration. Two‑marker
logic (orange = us, blue = them) is a system rule, not a palette accident.

## Type

- **Display — `--font-display` = Archivo** (600–900). Athletic grotesque for all
  headings, jersey numbers, the scoreboard. Tracking `-0.02em` to `-0.04em`,
  heavy weights for poster moments. Replaces Space Grotesk on the landing page.
- **Body/UI — Inter.** Workhorse for body, controls, dense data. Body measure
  65–75ch.
- **Hand — `--font-hand` = Caveat** (500–700). The coach's marker: kickers,
  arrow labels, circled callouts, margin notes. Used sparingly and never for
  body or primary headlines.
- **Numerals:** always `tabular-nums`. Jersey/score numbers set in Archivo; data
  tables in Inter tabular.
- **Size floor: 13px.** Nothing user‑facing goes below `text-[13px]` — not
  captions, not chips, not uppercase micro‑labels, not the copyright line. The
  reader is a coach glancing at a phone on a bright sideline, not a designer at
  a 27″ display. Use weight, colour or `tracking` to make a label recede, never
  size. (`text-xs` and the `text-[10/11/12px]` arbitraries are therefore out.)

## Signature primitives (`features/landing-page/components/tactic/`)

- **CourtDiagram** — SVG handball court to real 40×20 m proportions (6‑m
  goal‑area arc, 9‑m dashed free‑throw line trimmed to the sideline, centre line,
  goal). Chalk on court, ink on paper. The recurring motif: hero canvas, band
  backgrounds, dividers, final CTA. With `formation`, a real setup is chalked on
  — the opponent's 6:0 defence + keeper (blue) vs. your attack with a pivot at
  the line (orange) — as calm, organized board‑play, never scattered magnets.
- **PlayerMagnet** — round token, jersey number in Archivo, team colour (orange
  us / blue them). Restrained magnet look: one soft radial + a thin rim + a real
  offset shadow. Numbered magnets are the point‑list bullet across the operate
  bands (the coach's roster), replacing generic icon squares.
- **MarkerArrow** — slightly rough hand‑drawn SVG arrow (orange/blue/chalk) with
  optional draw‑on. Connects steps, points at actions, shows flow.
- **MarkerLabel / Kicker** — Caveat label, optional marker underline/circle. The
  one section kicker grammar (not a tracked uppercase eyebrow).
- **BoardCard** — pinned‑to‑the‑board surface: paper or court panel, one magnet
  dot **or** a strip of tape at a corner, a real soft board shadow. Restrained;
  never nested.
- **BoardScreenshot** — frames a real app screenshot as a shot pinned to the
  board (flat frame + magnet/tape accent, thin chalk/ink border). **No**
  macOS traffic‑light chrome.

## Hero devices

The landing hero shows the product as two devices on the court — a tablet
(game flow) and a phone (quota rings), real demo captures from the `geraete`
group of `scripts/screenshots/capture.mjs`. Plain dark frames, no notch, one
real offset shadow, a faint sheen on the glass; no coloured halo. They fly in
once (tablet from the right at an angle, phone from below in front), float a
few pixels and lean a couple of degrees toward a fine pointer; reduced motion
shows the rest pose at once. The marker notes point at something IN the
picture — the tablet note's arrow drops into the chart onto a marker circle
round the turn of the game, never at the app's chrome. The same choreography
is the `HeroDevices` composition in remotion-statix, with the same rest poses.

The one urgency device on the page is the founder deadline
(`founder-countdown.tsx`): a magnet with the days left, the dated line on the
server, gone once the date has passed. No price figure in it.

## Ratgeber (Read surface)

The guide pages (`/ratgeber` hub + `/ratgeber/[slug]` articles) are the world's
**Read** register: the same two grounds and marker grammar as the landing page,
tuned for long‑form comprehension and kept fully static / zero‑JS (only the FAQ
accordion is client) so every article stays crawlable.

- **Ground rhythm** mirrors the landing page: court signature bands for the
  hero header and the foot CTA, paper for the reading body, FAQ and related
  grid. Article: court hero → paper prose → paper FAQ → court CTA → paper
  related. The hub: court hero → paper board of category groups.
- **Heroes** are court bands with the `CourtDiagram` chalked behind (formation
  on the hub + CTA, plain goal‑end on article headers), a `BoardKicker` for the
  category, and the Archivo H1 in chalk — never the old `slate-950` +
  radial‑blob glow.
- **`.article-prose`** is the reading voice (`app/globals.css`): warm ink on
  paper, **Archivo** headings (not Space Grotesk), a short marker swipe under
  each `h2`, links with a soft marker highlight, the key‑takeaway blockquote
  restyled as a magnet‑pinned note (no bordered quote), and data tables set as
  a scoresheet (ink header rule, warm zebra, tabular figures).
- **Article cards** are notes pinned to the board: a paper card, one real board
  shadow, a single magnet dot. The category shows as a Caveat marker label only
  where cards are ungrouped (related); on the hub the section heading already
  names it.
- **App bridge** (`appBridge` module): where an article turns to measuring
  ("Kennzahlen zur Kontrolle"), a light marker‑tinted note — "Mit Statix
  gemessen", one sentence on what the app counts there, the registration and
  the one feature page that does it. Server‑rendered like every module. Only on
  articles that carry search traffic; it is a bridge, not an ad on every page.
- The foot CTA reuses the landing page's final‑CTA language — a court band with
  one solid orange action to the no‑account live demo.

## Funktionen (Detail surface)

`/funktionen` and its fifteen `/funktionen/<slug>` pages are the world's
**Detail** register: the same two grounds and marker grammar, arranged for
somebody who already knows what Statix is and wants to know whether it does the
one thing they came for.

- **Ground rhythm**, index: court hero → four alternating paper / paper‑panel
  bands, one per feature group → a court band for what is still being built →
  paper FAQ → court CTA. Feature page: court hero → paper (what it is) → court
  (the screenshots) → paper (the steps) → paper panel (the limits, then the FAQ)
  → paper (neighbours) → court CTA.
- **The dark bands are the ones that carry pictures.** The app UI is dark, so a
  screenshot pinned to the court is a print on the board; the same shot on paper
  is a cut‑out. That is why the shot band is court and not paper.
- **Screenshot layout follows the shape, not a grid.** Landscape app captures
  get the full board width, one under the other — halved into two columns their
  labels and table rows become texture. Phone captures group into their own row
  at `max-w-[19rem]`, which is the only size at which a 780×1688 shot means
  anything.
- **Status is part of the card.** `live`, `videoTier`, `beta` and `onRequest` render as one
  badge component in four tones; `live` is a quiet ink/chalk chip on purpose,
  because on a page where fourteen of fifteen entries are finished, the ones
  that are not are the news.
- **A drawn picture inside a real capture says so too.** The livestream shots
  (`/funktionen/handball-livestream`) are real captures of the viewer page and
  the live control room, but the picture they carry is the board's own court,
  drawn in perspective (`scripts/screenshots/livestream/court.mjs`) — there is
  no match footage in the pipeline, and a stock clip under our overlay would be
  a fabricated broadcast. The labels under those shots name it as drawn.
- **A drawn illustration says so.** `TaggingBenchMock` is the one non‑photograph
  in this world, and its own standfirst names it as drawn. Where a real capture
  exists it is used; the mock exists because the video stage resolves to object
  storage the screenshot machine cannot reach, and painting a match into an
  empty rectangle would be a fabricated product image.
- **The rest of an area is a list, not a card grid.** `FeatureCapabilities`
  (only `video-tagging`, from the copy's `capabilities`) sets two dozen
  functions of very different weight as scoresheet columns — group name over a
  heavy ink rule, one hairline row per function — on paper, between the drawn
  bench and the screenshot band. A card each would make "Vorlauf & Nachlauf"
  as big as the panorama stitch.
- **A showcase is still photographs.** `HoldGestureShowcase` on
  `/funktionen/halten-und-wischen` is interactive — a pad laid out like the
  app's hold menu swaps between six real captures of the same moment — but
  every frame is a capture, never a drawing. It walks through the frames on
  its own only while on screen, never under reduced motion, and stops for good
  at the first touch.
- **The steps are a film, not a list.** Where a feature has a step film
  (`FEATURE_FILMS` in `features/films/data/films.ts`), it replaces the
  "So läuft das" list and moves up under the overview: a 22–33 s Remotion film
  (repo remotion-statix, `StepsFilm`) that shows each step on a real capture —
  numbered magnet, one line, a margin note, the camera pans to the spot, a
  finger taps, a marker circle. The chapter bar carries the steps' titles from
  the bundle and jumps to each; the full step text stays in the document as a
  transcript to unfold (and as the list itself under reduced motion). It sits
  on paper when a dark band follows, on the court otherwise. The overview keeps
  its first paragraph; the rest unfolds under "Mehr dazu lesen". The same film
  pattern carries the five steps of `/handball-videoanalyse`, and a Ratgeber
  article can place a film with the `film` module (native player, no client JS).
- **New is a chip, and one place.** A feature marked `isNew` gets a solid
  orange "Neu" chip on its card and in its hero, and the header carries one
  spotlight magnet for it (`navigationSpotlight`). One at a time: two
  spotlights are no spotlight.
- **Below `sm`, the hero court drops its formation.** The magnets carry
  saturated team colour rather than the group's chalk tint, and at phone width
  the diagram no longer clears the text column — so the small‑screen variant
  keeps the chalk lines and loses the magnets.

Everything except the FAQ accordion is a server component, so a feature page
ships essentially no JavaScript — the same rule the Ratgeber pages follow.

## Motion — one language: "drawn on the board"

- Marker strokes, arrows and court lines draw in (stroke‑dashoffset) on scroll;
  magnets settle with a small overshoot. One orchestrated entrance per band from
  an already‑visible default, exponential ease‑out — not an identical fade on
  every section.
- Kept effects, re‑themed: the WebGL fluid ("SmokeCursor") stays on the dark
  **stats scoreboard** band as chalk/marker dust in brand hues, and respects
  `prefers-reduced-motion` and WebGL/GPU guards. Nothing covers the page before
  first paint — the hero is the first thing a visitor sees, always.
- Reach past transform/opacity: blur, clip‑path/mask (marker reveal), shadow.

## Bans (this world's anti‑patterns; the brief still wins over any of these)

The tactic board natively uses marker strokes, hand lettering, arrows, magnets,
tape, chalk lines and paper/board texture — those are *not* banned. Banned
because they are the discarded generic look, not this world:

- Gradient / clip‑text type. Emphasis = weight, size, or a marker underline.
- Radial‑blob glow backgrounds. Structure comes from court lines and grain.
- Glassmorphism (backdrop‑blur + stacked halo shadows) as card chrome.
- macOS faux‑browser chrome on screenshots.
- The violet→teal "AI" gradient (removed from tokens).
- Zero‑offset colored halos standing in for depth; shadows carry offset + blur.
- Neon‑on‑near‑black. The court is a real floor colour, not a black canvas.

## Accessibility & performance

Contrast: body/placeholder ≥ 4.5:1, large ≥ 3:1 — tint secondary text from the
ground's hue (chalk on court, warm ink on paper), never flat gray on colour.
Keep the app screenshots as the real proof; keep semantics, focus states, i18n
(`de`/`en`), PWA and offline behavior intact.

## Landing-page refinement after the October 2026 review

The concept, grounds, type roles and two-marker logic above remain the system.
These refinements take precedence over the earlier hero-device choreography:

- Primary orange action surfaces carry **ink lettering**, including their hover
  states. Small white lettering on marker orange does not meet AA contrast.
  On paper, text uses the darker marker-ink tone (HSL 22 85% 34%); the orange
  fill and decorative marker strokes keep the original primary colour.
- On phones the short promise and registration/demo pair lead straight into the
  real device captures; the trust notes and founder deadline follow the picture.
  Product proof must be visible before an extra screen of assurances.
- The hero devices are fully visible in their server-rendered rest pose. They
  retain a slow vertical float and gentle, bounded pointer lean, as requested.
  Float starts after three seconds, pauses outside the viewport and is disabled
  under reduced motion. Pointer lean uses a fine pointer only and resets
  immediately when motion is reduced. No invisible entrance delays the image.
  The marker circle draws once around the actual turn in the game.
- All content has a visible static default. Scroll choreography is enabled only
  by a no-preference media context and is reverted when that preference changes.
  Under reduced motion there are no counters, video loops, pulse/ping effects,
  smooth scrolling or WebGL. Figures always show their real final value.
- Marker dust remains a desktop enhancement on the scoreboard, loaded only
  when its band is visible and the device has a fine pointer. It is absent on
  touch devices, software-only renderers and under reduced motion, with the
  same static scoreboard. The solver uses a small texture budget and eight
  pressure passes; marker dust does not need retina-resolution simulation.
- Real analysis screenshots use the full reading width rather than two tiny
  columns. The second report is a native, keyboard-operable disclosure rather
  than another mandatory screen of scrolling. Labelled full-size-image links
  give phone readers a native zoom path.
- Inline detail links keep an underline and at least a 44px clickable height;
  secondary paper text remains legible rather than being faded and crossed out.

Die Sektionen erscheinen ohne zusätzliche Einblend-Timelines. Die gezogene Markierung im Hero und das direkte Feedback der Bedienelemente tragen die Bewegung; der Lesefluss benötigt kein GSAP/ScrollTrigger im initialen Bundle. Der optionale Kreidestaub lädt weiterhin erst im sichtbaren Statistikband.
