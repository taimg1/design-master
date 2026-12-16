# carshare / etalon-dark

Direction: the shared traits of the owner's dark picks (Mercury, Polestar, Raycast) applied to the same car-sharing
landing: a near-black ground, one neo-grotesk at medium weight, a moody full-bleed night photo, hairline grids
instead of cards, one cool-blue action.

![desktop](preview.png)

Started from `precision-utility` (hairlines, mono prices, links instead of buttons in cards) and moved to the measured
dark etalon values in [`library/etalons.md`](../../../library/etalons.md): near-black ground, 4/8/12 radii, 96-128
section spacing, display 64/500.

## Etalon blocks it borrows from
| Block in the preview | Reference | What it gave |
|---|---|---|
| hero: full-bleed photo, two-tone headline | [`hero/polestar-etalon`](../../../library/hero/polestar-etalon/) | moody full-bleed photo with the copy top-left; second line in grey at the same size instead of a size hierarchy; outlined ghost button |
| hero: search and actions row | [`hero/mercury-etalon`](../../../library/hero/mercury-etalon/) | the main input inside the hero with an attached primary pill and a ghost pill beside it; a designed strip at the bottom of the hero (here proof points instead of the legal line) |
| nav over the hero | [`nav/raycast-etalon`](../../../library/nav/raycast-etalon/), [`nav/mercury-etalon`](../../../library/nav/mercury-etalon/) | light pill "Увійти" on dark, 14 px links, `#9c9c9d` muted |
| catalog-grid: car card | [`catalog-grid/polestar-etalon`](../../../library/catalog-grid/polestar-etalon/) | hairline-divided cells, name, price line, picture, text links with arrows rather than buttons |
| how-it-works: step | [`how-it-works/mercury-home`](../../../library/how-it-works/mercury-home/), [`features/mercury-etalon`](../../../library/features/mercury-etalon/) | hairline accordion with one open step and a panel that follows it; panel swap cross-fades with blur |
| colours | [`features/raycast-etalon`](../../../library/features/raycast-etalon/), [`testimonials/raycast-etalon`](../../../library/testimonials/raycast-etalon/), [`testimonials/mercury-etalon`](../../../library/testimonials/mercury-etalon/), [`logo-cloud/mercury-etalon`](../../../library/logo-cloud/mercury-etalon/) | `#111214` / `#1b1c1e` / `#2f3031` surfaces, `#ededf3` text, light blue `#9bb4e6` / `#9dbad8` as the source of the accent |
| motion | [`hero/mercury-etalon`](../../../library/hero/mercury-etalon/), [`hero/raycast-etalon`](../../../library/hero/raycast-etalon/), [`footer/polestar-etalon`](../../../library/footer/polestar-etalon/) | 670 ms rise with a slight overshoot and 150 ms delay; 150-200 ms UI responses |

## Tokens (derived, not invented)
- **Palette**: `bg #111214` (Raycast features), `surface #1b1c1e` (Raycast testimonials), `surface-alt` and `border
  #2f3031` (Raycast nav), `border-strong #6a6b6c` (Raycast), `text` and `surface-inverse #ededf3` (Mercury),
  `text-muted #9c9c9d` (Raycast). Accent `#8fb3f5`: none of the three has a usable brand accent (Mercury's periwinkle
  `#5266eb` is listed as "do not take", Polestar has none, Raycast's red is artwork), so the accent is the light blue
  both Mercury (`#9bb4e6`) and Raycast (`#9dbad8`) use as their secondary tint, with chroma raised for one job: the
  primary action and the focus ring. `success #59d499`, `danger #ff6363` (Raycast UI colours). Stored as OKLCH.
- **Contrast** (WCAG): text/bg 16.1, text/surface 14.6, muted/bg 6.8, muted/surface 6.2, muted/surface-alt 4.8,
  on-accent/accent 8.9, on-accent/accent-hover 10.8, focus/bg 8.9, success/bg 10.1, danger/bg 6.4,
  border-strong/bg 3.5. Text over the hero photo sits on a 62% `bg` scrim (flagged for review by design-lint, as for
  any text on a photo).
- **Type**: Fixel for everything (MacPaw, Kyiv; a neo-grotesk close to Polestar Unica and Suisse), Geist Mono only for
  prices, step numbers and small tags (Raycast uses Geist Mono the same way). Scale 12/14/16/18/24/32/48/64; display
  64/500 = 4× body (Raycast 64/600, Mercury 45-59/480, Polestar 400); mobile display 32. Weights 400 and 500. Display
  tracking -0.02em.
- **Spacing** 4/8/12/16/20/24/32/48/64/96/128: section spacing 128 desktop, 96 mobile (Mercury 72-128, Raycast 96-224).
- **Radius** 4 (Mercury, car photos), 8 (strip, tags), 12 (Mercury panels), full for buttons and the search
  (Mercury, Raycast). Polestar is square; the grid cells stay square. No shadows, no gradients.
- **Photography**: one full-bleed night street photo, with a separate portrait crop (0.52) on mobile
  (`hero-lviv-octavia-night-portrait.webp`), as Polestar does (0.52).

## Motion
CSS only; nothing moves under `prefers-reduced-motion: reduce`.

| What | Duration | Easing | From |
|---|---|---|---|
| Button and field background, colour, border | 150 ms (`fast`) | `cubic-bezier(0.2, 0, 0, 1)` ease-out | Polestar UI 150-200 ms |
| Button press `scale(0.97)`, link arrow nudge 4 px | 150 ms | ease-out | |
| Card cell hover fill, accordion icon turn | 250 ms (`base`) | ease-out | |
| How-it-works panel swap: cross-fade with blur | in 300 ms (`panel-in`), out 500 ms (`panel-out`) | ease-out | Mercury tab panels 300/500 ms with blur |
| Section reveal: headline, line, actions rise 48 px with fade | 670 ms (`reveal`), delay 150 ms, stagger 150 ms | `cubic-bezier(0.28, 1.1, 0.74, 1)` (slight overshoot) | Mercury intro rise 670 ms |

The preview plays the reveal on demand ("Програти появу") so screenshots stay stable.

## Ukrainian glyph check
| Family | File checked | Є є І і Ї ї Ґ ґ |
|---|---|---|
| Fixel | MacPaw/Fixel `fonts/variable/FixelVariable.ttf` (the file the preview loads) | all 8 present |
| Geist Mono | google/fonts `ofl/geistmono/GeistMono[wght].ttf` | all 8 present |

Checked with `python3 styles/check-ua-glyphs.py` on 2026-12-16.

## Preview
`preview/index.html`: nav over a full-bleed hero with search, catalog-grid (three cells), how-it-works (one open
step), and a system sheet (`data-section="content"`): primary, secondary and ghost buttons in default, hover, focus,
active, disabled and loading; the type scale; the colours. design-lint: 0 errors on desktop and mobile; 23 warnings,
all `contrast-needs-review`: text over the hero photo, and the decorative arrow glyphs. Mobile: `preview-mobile.png`.

## What makes it different
From etalon-light: near-black ground, Fixel, tighter radii (4-12), cool-blue accent, full-bleed photo with the copy on
it, hairline grid instead of separate cards. Both share the etalon rules: one grotesk, display 3-4× body at weight 500,
pills, near-monochrome with one accent, 80-128 section spacing, portrait crops on mobile.

Photos (Unsplash licence): hero [TBN8xrBOgs4](https://unsplash.com/photos/TBN8xrBOgs4) by Pavlo (downloaded at 2400 px,
re-encoded at 1920 px and a portrait crop made here); cars and Lviv are the prototype's, listed in
`products/carshare/prototype/CREDITS.md`.
