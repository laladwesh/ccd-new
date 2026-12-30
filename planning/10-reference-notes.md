# Reference notes — https://iitg.ac.in/freshers/

**Traceability:** reviewed 2026-12-28. First pass from the live page's raw HTML only. Second, authoritative pass from the real source, provided by the project owner at `C:\Users\Asus\OneDrive - Indian Institute of Technology Guwahati\Desktop\SWC\FresherPortal\frontend` (reviewed files: `src/App.js`, `src/common/Navbar.js`, `src/common/Footer.js`, `src/pages/Homepage.js`, `src/components/Homepage/Homepage.js`, `src/components/Homepage/Saathi.js`, `src/components/FacilitiesPage/Main.js`, `tailwind.config.js`, `public/` directory listing), also reviewed 2026-12-28.

Read for layout/structure only — nothing from its HTML, CSS, JS, images, fonts, icons, or text is copied into our codebase, and none of its colors, typefaces, or spacing values are used below. A no-copy check of our own `frontend/` against this source was run the same day; see `REPORT.md` for the search terms and result.

**Correction from the first pass:** based on the deployed page's raw HTML, I noted a preloaded hero *video*. Having now read the real source, the actual Home hero is an **image carousel** (`react-slick`, 4 static images, 100vh), not a video. The earlier note was a reasonable reading of limited evidence, but it was wrong — stated plainly rather than left uncorrected.

## What the source actually shows

- **`src/pages/Homepage.js`** renders four stacked sections: a hero (`components/Homepage/Homepage.js`), then two more content blocks, then a footer. No global nav wraps the whole app.
- **The Home hero** (`components/Homepage/Homepage.js`): a full-viewport-height (`h-[100vh]`) `react-slick` image carousel — 4 images, autoplay every 3s, infinite loop, dots, pause-on-hover — with a flat black 40%-opacity overlay on top. On top of *that* overlay sits: (a) its own one-off centered nav bar (white text links, a hover-opening dropdown per group, no icons), and (b) a centered block below it — the institute crest, then an all-caps bold heading ("Welcome to Indian Institute of Technology Guwahati"), then a smaller subtitle. Everything in the hero is centered, not asymmetric.
- **Every other page** uses a *different*, second nav component (`src/common/Navbar.js`): a white, pill-shaped bar (`rounded-full`, `shadow-md`) inset from the page edges by padding, logo+name on the left, a vertical divider, then text links and three hover-triggered dropdown groups on the right, plus a hamburger below `md` breakpoint. **This component is never rendered on Home itself** — confirmed by reading `App.js`'s routing and `Homepage.js`'s own imports; `common/Navbar.js` is only pulled in by the inner pages (e.g. `components/FacilitiesPage/Main.js`). So the real site runs two different nav designs, not one consistent header.
- **Neither nav is sticky or fixed** — checked both files directly for `position`/`sticky`/`fixed` classes; there are none. My first-pass guess that the nav was "almost certainly sticky" was wrong too, and is corrected here rather than left standing.
- Dropdowns open on hover (`group-hover`) with a transition, each revealing a small stacked list of plain text links on a white (or, in the hero nav, black) background.

## Patterns taken (in our own words, not reproduced exactly)

1. **Full-bleed hero band** that spans the full browser width and a large vertical height, distinct from our current two-column, container-width hero — the one structural idea worth carrying over.
2. **A short heading + one-line subtitle layered over the photo**, rather than a full paragraph competing with the image.
3. **A header band that is visually distinct from the hero image beneath it** — even though their implementation merges nav into the hero overlay, the underlying idea (nav region, then image region) is one we can use cleanly by keeping them as two separate, stacked bands instead of merging them.

## Patterns rejected

- **The image carousel.** Confirmed in the real source this time, not assumed. You already decided against a rotating carousel for our hero; that stands — a single static photo, not four auto-advancing ones.
- **Centering everything in the hero** (nav, crest, heading, subtitle all centered). Our brief bans a centered hero; we keep left-aligned text even full-bleed.
- **The pill-shaped, rounded, drop-shadowed nav bar** used on their inner pages (`rounded-full`, `shadow-md`, inset from the page edges). This directly matches two of our brief's own banned patterns (large rounded corners, drop-shadows) — rejected outright, not adapted.
- **Two different nav designs across one site.** Confirmed as a real inconsistency in their app (dead code even — `common/Navbar.js` isn't used on Home), not a pattern to learn from. Our site keeps exactly one header component everywhere, which we already verified by script.
- **Hover-only dropdown menus with no visible affordance beyond a ▼ and a color change.** Not needed — our nav doesn't currently have multi-level dropdowns, and nothing in this review suggests we should add them.
- Any specific color, typeface, spacing, icon, image, or exact layout from their code — not reproduced.

## Proposed Hero (unchanged from the first pass, now on firmer evidence)

Built from the approved tokens — primary #16233A, ink #1B1F27, muted #5E6573, paper #FFFFFF, band #F5F1EA, rule #DCD6CC, accent #9A7440; Newsreader headings, Public Sans body.

```
┌──────────────────────────────────────────────────────────────────┐
│  [logo]  CCD, IIT Guwahati     Home  Recruiters  Students  …      │  ← header band, paper bg, its own row
├──────────────────────────────────────────────────────────────────┤
│                                                                    │
│   (full-bleed static photo — campus, or another real asset —     │
│    with a flat primary-navy scrim behind the text block only,    │
│    not a full-image dark overlay the way their hero uses one)    │
│                                                                    │
│   Placement Cell, IIT Guwahati                    ← caption,      │
│                                                       Public Sans  │
│   Centre for Career                                ← Newsreader,  │
│   Development                                        white, left- │
│                                                       aligned,     │
│                                                       lower-left   │
│                                                                    │
│   [ For Recruiters ]   For Students →                             │
│                                                                    │
└──────────────────────────────────────────────────────────────────┘
```
- One static photo, full-bleed, no carousel, no video.
- Text block lower-left, asymmetric, on a scrim behind just the text (not the whole image) — the opposite of their fully-centered treatment.
- Header stays a separate band above the hero, not merged into it the way their hero-nav is.
- Below the fold, normal `paper`/`band` container-width sections continue exactly as now.

## Proposed Navbar

```
┌──────────────────────────────────────────────────────────────────┐
│ [crest] Centre for Career Development      Home For Recruiters    │
│                                             For Students Team      │
│                                             Documents Events       │
│                                             [ Contact the Cell ]   │
└──────────────────────────────────────────────────────────────────┘
```
- Same one header component on every page (unlike their two-nav split) — square corners, no shadow, a single 1px bottom rule, `paper` background, `ink` link text, `primary` for the "Contact the Cell" button.
- Not sticky/fixed — matches what their real nav actually does (neither of theirs is sticky either), and keeps this a plain, low-complexity change rather than adding new scroll-driven behavior nobody asked for.
- No hover dropdowns — not something this review found a reason to add.

Stopping here for your review, as instructed — no page has been built or changed.
