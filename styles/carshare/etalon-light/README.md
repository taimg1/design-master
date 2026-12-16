# carshare / etalon-light

Direction: the shared traits of the owner's light benchmarks (Wander, Rivian, Cowboy) applied to car sharing: an
off-white ground, one grotesk at regular-to-medium weight, a large real street photo in a rounded frame, one amber
action, wide quiet spacing.

![desktop](preview.png)

Started from `precision-utility` (Onest, hairlines, mono prices) and corrected to the measured etalon values in
[`library/etalons.md`](../../../library/etalons.md): heavier spacing (80-128 instead of 64-96), larger radii
(8/12/16 instead of 4/8/12), one weight lighter display (500 instead of 600), the acid lime replaced by Rivian's amber.

## Etalon blocks it borrows from
| Block in the preview | Reference | What it gave |
|---|---|---|
| hero: headline over a rounded media card | [`hero/rivian-etalon`](../../../library/hero/rivian-etalon/), [`showcase/rivian-etalon`](../../../library/showcase/rivian-etalon/) | large type on a light ground above a 16 px-radius media frame; headline + short paragraph in one row; amber `#ffac03` for the single action; 128/80 section padding |
| hero: proof strip | [`hero/cowboy-etalon`](../../../library/hero/cowboy-etalon/) | three proof points in a strip under the hero, 14 px; display at weight 400-500, not bold |
| hero: search pill | [`nav/wander-home`](../../../library/nav/wander-home/), [`hero/wander-home`](../../../library/hero/wander-home/) | search as one white pill with segmented fields; weights 450/550; muted `#636363` |
| catalog-grid: car card | [`catalog-grid/wander-home`](../../../library/catalog-grid/wander-home/) | real photo on top with 12 px radius, name and price on one line, meta line below, green availability `#008433` |
| how-it-works: step | [`how-it-works/mercury-home`](../../../library/how-it-works/mercury-home/) | hairline accordion with one open step and a picture panel beside it (structure only; colours stay light) |
| colours, ground | [`features/cowboy-etalon`](../../../library/features/cowboy-etalon/), [`trust/cowboy-etalon`](../../../library/trust/cowboy-etalon/), [`footer/wander-home`](../../../library/footer/wander-home/) | `#f8f8f5` ground, `#1d1d1d` ink, `#e6e3dc` hairline |
| motion | [`hero/cowboy-etalon`](../../../library/hero/cowboy-etalon/), [`showcase/raycast-etalon`](../../../library/showcase/raycast-etalon/), [`nav/rivian-etalon`](../../../library/nav/rivian-etalon/) | staged reveal of headline, line, media; ease-out UI fades |

## Tokens (derived, not invented)
- **Palette**: `bg #f8f8f5` (Cowboy), `surface #ffffff`, `surface-alt #f2f2f2` (Rivian), `text` and
  `surface-inverse #1d1d1d` (Cowboy), `text-muted #636363` (Wander), `border #e6e3dc` (Wander), `border-strong #8e8e8e`
  (Wander, for the ghost button and inputs), `text-inverse-muted #b8b8b8` (Rivian footer), `accent #ffac03` (Rivian)
  with `on-accent #1d1d1d`, `accent-hover #f29a00`, `success #008433` (Wander), `danger #c4321e`. Stored as OKLCH.
  Near-monochrome: the amber is used only for the primary action.
- **Contrast** (WCAG): text/bg 15.8, muted/bg 5.7, muted/surface 6.0, muted/surface-alt 5.4, on-accent/accent 9.0,
  on-accent/accent-hover 7.5, inverse text 15.8, success/surface 4.8, danger/surface 5.5, border-strong/surface 3.3.
  Focus ring is ink: amber against the ground is only 1.8.
- **Type**: Onest for everything (grotesk, as on all eight etalons), Geist Mono only for prices, dates and step
  numbers (as On, Cowboy and Raycast use mono). Scale 12/14/16/20/24/32/40/56; display 56/500 = 3.5× body (etalons:
  display 45-72 at 400-600 over 14-18 body); mobile display 40. Weights 400 and 500. Display tracking -0.025em.
- **Spacing** 4/8/12/16/24/32/40/56/80/96/128: section spacing 96 desktop, 80 mobile, 128 at the page end
  (benchmarks 80-128).
- **Radius** 8 (Wander, Cowboy), 12 (Wander cards, Rivian), 16 (Rivian media), full for buttons and search (six of
  eight etalons use pills). No shadows, no gradients.
- **Photography**: the hero is a real street photo in a 16 px frame on desktop and a separate portrait crop (0.62) on
  mobile (`hero-lviv-polo-portrait.webp`), not the desktop picture shrunk; five etalons do the same (Rivian 0.46,
  Cowboy 0.54).

## Motion
CSS only; nothing moves under `prefers-reduced-motion: reduce`.

| What | Duration | Easing | From |
|---|---|---|---|
| Button and field background, colour, border | 200 ms (`fast`) | `cubic-bezier(0.2, 0, 0, 1)` ease-out | Rivian buttons 200 ms ease-out, Wander crossfades 200 ms |
| Button press | 200 ms, `scale(0.97)` | ease-out | |
| Nav link underline, arrow nudge 4 px | 200 ms | ease-out | On nav underline 200 ms |
| Card photo zoom 1.03 on hover, accordion icon turn | 300 ms (`base`) | ease-out | Cowboy bar 300 ms, On panel 300 ms |
| Section reveal: headline, line, media rise 24 px | fade 600 ms (`reveal-fade`), rise 900 ms (`reveal`), stagger 150 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Cowboy 600/900 ms, Raycast card curve |

The preview plays the reveal on demand ("Програти появу") so screenshots stay stable.

## Ukrainian glyph check
| Family | File checked | Є є І і Ї ї Ґ ґ |
|---|---|---|
| Onest | google/fonts `ofl/onest/Onest[wght].ttf` | all 8 present |
| Geist Mono | google/fonts `ofl/geistmono/GeistMono[wght].ttf` | all 8 present |

Checked with `python3 styles/check-ua-glyphs.py` on 2026-12-16.

## Preview
`preview/index.html`: nav, hero with search, catalog-grid (three car cards), how-it-works (one open step), and a
system sheet (`data-section="content"`): primary, secondary and ghost buttons in default, hover, focus, active,
disabled and loading; the type scale; the colours. design-lint: 0 errors on desktop and mobile; 2 warnings, both
`contrast-needs-review` for the decorative arrow glyph. Mobile: `preview-mobile.png`.

## What makes it different
From etalon-dark: light warm-neutral ground, Onest, softer radii (8-16), amber accent, media framed and set under
the headline instead of full bleed. From the current `warm-editorial`: no serif, no green, near-monochrome, display
type as large as the etalons'.

Photos (Unsplash licence) are the prototype's, listed in `products/carshare/prototype/CREDITS.md`: hero
[Xf1WMOtrtzA](https://unsplash.com/photos/Xf1WMOtrtzA) (portrait crop made here), cars
[TBN8xrBOgs4](https://unsplash.com/photos/TBN8xrBOgs4), [iyi0_iUxMJM](https://unsplash.com/photos/iyi0_iUxMJM),
[yTgUWBNBWMI](https://unsplash.com/photos/yTgUWBNBWMI), Lviv [wLyFiEti95s](https://unsplash.com/photos/wLyFiEti95s).
