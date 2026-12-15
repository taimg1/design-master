# carshare / warm-editorial

Direction (research 8.2, "Carpathian Warm Editorial"): borrowing a well-kept car from a neighbour — documentary
photography, a literary serif over a warm stone canvas, one deep pine accent, generous spacing.

![desktop](preview.png)

## References used (from `library/`)
| Reference | What it gave |
|---|---|
| `hero/paulcamper-home`, `trust/paulcamper-home` | full-bleed photo hero, white search pill, trust bar fused to the hero edge; pine `#295641`, stone `#f6f5f1`, 48 px display, 8/16/24/40/60 spacing |
| `catalog-grid/paulcamper-home` | card scan path photo → owner → specs → price per day, 24 px image radius |
| `hero/monarch-home`, `testimonials/monarch-home` | ink `#22201d`, muted `#65625d`, light display weights, single small pill CTA |
| `hero/hipcamp-home` | cream surface `#fdfbf6`, 48/20/16/14 scale |
| `faq/granola-home`, `testimonials/granola-home` | serif headings at 48/36/24/18, hairline border, 96 px section rhythm |
| `hero/kindred-home` | 55 px light display (→ 56), pill buttons over documentary photo |
| `audience-split/yescapa-home` | a dark inset surface reserved for the owner side (`surface-inverse`, dark pine) |

## Tokens (derived, not invented)
- Palette: `bg #f6f5f1` (PaulCamper), `surface #fdfbf6` (Hipcamp), `text #22201d` and `text-muted #65625d` (Monarch),
  `accent #295641` (PaulCamper), `border #d9d5cc` (Granola's hairline warmed to the canvas), `surface-inverse #1f3a2d`
  (accent darkened for the owner chapter). Stored as OKLCH in `tokens.json`.
- Contrast (WCAG): text/bg 14.9, muted/bg 5.6, muted/surface 5.9, on-accent/accent 8.1, on-accent/accent-hover 10.5,
  focus (pine)/bg 7.7, success/surface 4.9, danger/surface 6.3.
- Type: Literata (display 500) + Fixel (UI 400/600) + JetBrains Mono (prices). Scale 12/14/16/18/24/36/48/56.
- Spacing 4/8/12/16/24/32/40/64/80/96; radius 8/16/24/full; no shadows, no gradients; motion 140-180 ms ease-out.

## Ukrainian glyph check
`python3 styles/check-ua-glyphs.py <file>` on the exact font files:

| Family | File checked | Є є І і Ї ї Ґ ґ |
|---|---|---|
| Literata | google/fonts `ofl/literata/Literata[opsz,wght].ttf` | all 8 present |
| Fixel | MacPaw/Fixel `fonts/variable/FixelVariable.ttf` (also what the preview loads) | all 8 present |
| JetBrains Mono | google/fonts `ofl/jetbrainsmono/JetBrainsMono[wght].ttf` | all 8 present |

No Russian-foundry families (TypeTogether, MacPaw/AlfaBravo, JetBrains).

## Preview
`preview/index.html`: nav + hero + catalog-grid, only these tokens. design-lint: 0 errors on desktop and mobile; the
warnings are `contrast-needs-review` for text over the hero photo (scrim at 38% of `surface-inverse`).
Mobile: `preview-mobile.png`.

## What makes it different
Serif display and pill shapes, the warmest palette of the three, the most air (64-96 px section rhythm). Trust is
told in words on the hero edge, not in badges.

Photos (Unsplash licence, placeholders until real western-Ukrainian shots exist): street
[eiXvHckcPr0](https://unsplash.com/photos/eiXvHckcPr0), cars [iyi0_iUxMJM](https://unsplash.com/photos/iyi0_iUxMJM)
(Ivano-Frankivsk plates), [wnvDfLwM9zU](https://unsplash.com/photos/wnvDfLwM9zU),
[TJXN9PRIrNw](https://unsplash.com/photos/TJXN9PRIrNw).
