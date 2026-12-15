# carshare / urban-mobility

Direction (research 8.2, "Modern Urban Mobility"): a confident European mobility brand — wide display type, warm
stone alternating with matte asphalt chapters, an inset rounded hero with the search straddling its edge, spec chips,
one safety-orange action.

![desktop](preview.png)

## References used (from `library/`)
| Reference | What it gave |
|---|---|
| `hero/virtuo-home`, `how-it-works/virtuo-home` | inset rounded hero (30 px), search bar over the frame edge, stone `#f1efea`, ink `#1c1f20`, 60/26/18/16 scale |
| `catalog-grid/virtuo-home` | matte charcoal tray `#1c1f20` with white cards, price first, spec row |
| `nav/lynkco-home`, `hero/lynkco-home`, `locations/lynkco-home` | one-accent rule on dark surfaces, 72/48/24/18 scale, 8/16/24/32/40/80 spacing |
| `nav/slate-home`, `footer/slate-home` | safety orange `#ff4f00`, heavy display vs light UI, border grey `#cfcfcf`, 24/32/40/96 rhythm |
| `locations/poppy-home` | 10/20 px radii, real cars at named places |
| `footer/n26-home` | warm stone over a dark band for legal/contacts |

## Tokens (derived, not invented)
- Palette: `bg #f1efea` and `surface-alt #e5e5e2` (Virtuo), `surface-inverse` and `text #1c1f20` (Virtuo charcoal),
  `text-muted #656565` (Virtuo), `border #cfcfcf` (Slate), `accent #ff4f00` (Slate) with dark `on-accent`. Stored as
  OKLCH.
- Contrast: text/bg 14.4, muted/bg 5.1, text-inverse/surface-inverse 14.4, inverse-muted/surface-inverse 8.3,
  on-accent/accent 5.0, on-accent/accent-hover 5.8, focus `#e04400` 3.7 on stone and 4.0 on charcoal (a ring that works
  on both chapters), success/surface 5.9, danger/surface 6.6. Orange is never used as text on stone (2.9).
- Type: Unbounded (display 500/600, short headlines of 2-5 words) + IBM Plex Sans (UI) + IBM Plex Mono (spec chips
  `+ Автомат`). Scale 12/14/16/18/26/36/48/60.
- Spacing 4/8/12/16/20/24/32/40/60/80/100; radius 10/16/30/full; no shadows, no gradients; motion 150-200 ms.

## Ukrainian glyph check
| Family | File checked | Є є І і Ї ї Ґ ґ |
|---|---|---|
| Unbounded | google/fonts `ofl/unbounded/Unbounded[wght].ttf` | all 8 present |
| IBM Plex Sans | google/fonts `ofl/ibmplexsans/IBMPlexSans[wdth,wght].ttf` | all 8 present |
| IBM Plex Mono | google/fonts `ofl/ibmplexmono/IBMPlexMono-Regular.ttf` | all 8 present |

Checked with `python3 styles/check-ua-glyphs.py`. Foundries: NaN / Studio Koto, IBM (Bold Monday).

## Preview
`preview/index.html`: nav + inset hero with search + catalog-grid on a charcoal tray. design-lint: 0 errors on desktop
and mobile; warnings are `contrast-needs-review` for the headline over the photo (scrim at 50%). Mobile:
`preview-mobile.png`.

## What makes it different
Wide geometric display and the largest radii, a light/dark chapter rhythm instead of one canvas, orange reserved for
the single action, mono spec chips on every card. The most "automotive" of the three.

Photos (Unsplash licence, placeholders): hero and card [iyi0_iUxMJM](https://unsplash.com/photos/iyi0_iUxMJM)
(Ivano-Frankivsk plates), [wnvDfLwM9zU](https://unsplash.com/photos/wnvDfLwM9zU),
[TJXN9PRIrNw](https://unsplash.com/photos/TJXN9PRIrNw).
