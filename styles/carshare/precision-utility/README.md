# carshare / precision-utility

Direction (research 8.2, "Alpine Precision Utility"): fintech-grade clarity applied to car sharing — search in the
nav, a short hero, dense inventory, hairlines instead of shadows, one acid-lime action, prices in mono.

![desktop](preview.png)

## References used (from `library/`)
| Reference | What it gave |
|---|---|
| `nav/wander-home`, `hero/wander-home` | search pill inside the nav, separate supply-side pill, ~35vh dark-scrim hero; 14 px at 450/550, `#636363` muted |
| `catalog-grid/wander-home` | dense rows, 12 px image radius, green savings line `#008433` |
| `hero/rove-home`, `catalog-grid/rove-home`, `trust/rove-home` | canvas `#f8f8f7`, availability pill on the photo, 8/12 px radii, 48/36/24 scale |
| `testimonials/ramp-home`, `faq/ramp-home` | ink `#0c0a08`, lime `#e4f222`, 64/72 px display, hairline `#d2cecb`, 8/16/24/32/64 spacing |
| `footer/stripe-home` | hairline rules, 14/16 px dense text, 4 px radius |
| `how-it-works/mercury-home` | hairline accordion instead of cards |

## Tokens (derived, not invented)
- Palette: `bg #f8f8f7` (Rove), `surface #ffffff`, `text #0c0a08` (Ramp), `text-muted #636363` (Wander),
  `border #dcd9d5` (Ramp hairline lightened), `accent #e4f222` with `on-accent #0c0a08` (Ramp), `success #008433`
  (Wander), `surface-inverse #0c0a08`. Stored as OKLCH.
- Contrast: text/bg 18.6, muted/bg 5.7, muted/surface 6.0, on-accent/accent 16.0, success/surface 4.8,
  danger/surface 5.6. Focus is ink (`#0c0a08`), since lime is too light to be a ring on this canvas.
- Type: Onest (heading 600 with -0.03em tracking, body 400/500) + Geist Mono (prices, counts). Scale
  12/14/16/20/24/36/52/64.
- Spacing 4/8/12/16/24/32/40/64/96 (densest of the three); radius 4/8/12/full; no shadows, no gradients;
  motion 120-160 ms.

## Ukrainian glyph check
| Family | File checked | Є є І і Ї ї Ґ ґ |
|---|---|---|
| Onest | google/fonts `ofl/onest/Onest[wght].ttf` | all 8 present |
| Geist Mono | google/fonts `ofl/geistmono/GeistMono[wght].ttf` | all 8 present |

Checked with `python3 styles/check-ua-glyphs.py`. Foundries: Simpals (Moldova), Vercel.

## Preview
`preview/index.html`: nav (with search) + hero + catalog-grid. design-lint: 0 errors on desktop and mobile; warnings
are `contrast-needs-review` for text over the hero photo (scrim at 62%). Mobile: `preview-mobile.png`.

## What makes it different
Grotesk-only, the coolest and most neutral palette, the densest spacing and the tightest radii; the two-tone headline
and mono numbers carry the "nothing hidden" message. Lime is the only colour on the page.

Photos (Unsplash licence, placeholders): street [mltyLxWhYNA](https://unsplash.com/photos/mltyLxWhYNA), cars
[iyi0_iUxMJM](https://unsplash.com/photos/iyi0_iUxMJM), [wnvDfLwM9zU](https://unsplash.com/photos/wnvDfLwM9zU),
[TJXN9PRIrNw](https://unsplash.com/photos/TJXN9PRIrNw).
