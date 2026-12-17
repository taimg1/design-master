# nav-gallery / glass-dark

Direction: dark translucent glass over a coloured backdrop, every control a pill or a circle, one lime accent for the
primary action and the current item, from the owner's Sylva and Hovira etalons with the glass recipe and motion
measured on Linear, Raycast, Apple, Perplexity and Material 3.

One token set for the navigation gallery (owner contract 2026-12-17): headers and side navigation for regular sites,
not a dashboard. The owner approves this preview before the Designer builds the gallery variants.

![desktop](preview.png)

Mobile: [`preview-mobile.png`](preview-mobile.png). Live page: [`preview/index.html`](preview/index.html) (the rail
collapse, the compact header, the drawer and the accordion run their real transitions).

## References and what each gave
| Part | Reference | What it gave |
|---|---|---|
| side panel, current row, collapse | [`side-nav/sylva-crm-etalon`](../../../library/side-nav/sylva-crm-etalon/) | one panel in two states (263 / 61 → 264 / 64), radius ≈22 → 24, 40 px rows with 18 px icons, small caps group labels, current row as a lighter fill plus a lime dot, counters as small pills, collapse toggle in the top-right corner; lime `#caee52` |
| header controls | [`nav/sylva-crm-etalon`](../../../library/nav/sylva-crm-etalon/) | 40 px controls of one shape family: search pill with ⌘K, one lime pill, round icon button with a coral counter, avatar; dark controls on lighter glass |
| rail capsules, current as a filled circle | [`side-nav/hovira-energy-etalon`](../../../library/side-nav/hovira-energy-etalon/) | the collapsed rail as short capsules split by purpose with a round "more" button; the current item as a filled circle (here lime instead of their green) |
| inset bar, darker search | [`nav/hovira-energy-etalon`](../../../library/nav/hovira-energy-etalon/) | rounded glass bar inset from the edge (≈84 px, radius 22-26 → 72 px, radius 24); the search pill darker than the bar it sits on, contrast from opacity steps |
| dark glass recipe | [`nav/linear-home`](../../../library/nav/linear-home/), [`nav/raycast-etalon`](../../../library/nav/raycast-etalon/) | 0.75-0.9 near-black fill (→ 0.82), blur 20 (Linear) and 5 (Raycast) → 20 for bars, 8 % hairline (→ `border` 8 %, `border-glass` 10 %), inset 1 px top highlight 15 % (→ 14 %); Raycast's floating bar 16 px from the top |
| colour behind glass, curtain | [`nav/apple-vision-pro`](../../../library/nav/apple-vision-pro/) | `saturate(1.8) blur(20px)` → `saturate(1.5)` with the blur so the backdrop colour stays alive in the glass; 240-254 ms bar changes |
| rail mechanics | [`side-nav/perplexity-home`](../../../library/side-nav/perplexity-home/) | 280 ↔ 56 width in 200 ms `cubic-bezier(0.2,0,0,1)`, labels fading with the width, hover labels in the rail, 150 ms row states, drawer from the left on mobile |
| rail indicator, curve | [`side-nav/material3-components`](../../../library/side-nav/material3-components/) | pill/circle indicator behind the icon rather than a side bar; the single standard curve `cubic-bezier(0.2,0,0,1)` |

Summary of all of them: [`library/nav-gallery.md`](../../../library/nav-gallery.md).

## Tokens (derived, not invented)
- **Glass layers** (rgba, so the backdrop shows through):
  - `surface-glass` `rgba(16,19,18,0.58)` + `blur.panel` 32 + saturate 1.5: panels that lie over the backdrop (Sylva
    panel est. 60-70 % dark over ≥24 px blur).
  - `surface-glass-strong` `rgba(12,14,13,0.82)` + `blur.bar` 20 + saturate 1.5: header bar, rail capsules, drawer,
    tooltips; anything page content scrolls under (Linear 0.8 / 20 px, Raycast 0.75-0.9, Hovira capsules 85-90 %).
  - `surface-control` `rgba(0,0,0,0.3)` + `blur.control` 12: search pill and icon buttons, darker than the glass they
    sit on (Sylva, Hovira).
  - `surface-hover` 6 % white, `surface-active` 12 % white (Sylva active row `#464b47` over `#313433` ≈ +10 % white;
    Linear hover 8 %).
  - Edge: `border-glass` 10 % white 1 px, and `shadow.glass` = soft drop `0 12px 32px` 32 % black plus the inset 1 px top
    highlight 14 % white (`highlight-glass`). `shadow.control` = inset highlight 6 % only. `scrim` 56 % for the drawer.
- **Backdrop**: `bg` `#0b0d0c` under three radial gradients (`gradient` in the tokens, in this order): teal
  `rgb(46,94,96)` top-left, amber `rgb(124,92,55)` right, moss `rgb(82,100,44)` bottom (the Sylva teal background and
  Hovira's warm interior, muted). The amber was darkened from `rgb(140,104,62)` so that white text on its core keeps
  5.46 (4.51 before). A photo may replace the gradient if no part of it is lighter than the amber core (relative
  luminance ≤ 0.12) under panel glass; under `surface-glass-strong` any photo works (5.31 even over near-white).
- **Text**: `text` `#f1f3ee`, `text-muted` `#a9aea7` (Sylva secondary ≈60 % white, as a solid so it can be measured),
  `text-disabled` `#6c716b`. Tinted neutrals with a faint green cast (hue 125-175), stored as OKLCH.
- **Accent**: `accent` `#caee52` (Sylva, oklch 0.895 0.182 121) for the primary pill, the current item (dot in rows and
  header links, filled circle in the collapsed rail) and the focus ring; `accent-hover` `#d7f47c`; `on-accent`
  `#151b05`. No second accent: `danger` `#ff8a6a` (Sylva's coral counter) is a notification colour only, `success`
  `#7ad69e` a status colour only.
- **Type**: Onest for everything (a geometric grotesk close to the etalons' rounded sans; verified Ukrainian glyphs).
  Scale 11 / 12 / 14 / 16 / 20 / 28 / 40 / 56; nav labels 14/500 (Perplexity and Raycast 14, Linear 13, Sylva ≈15),
  group labels 11/500 caps +0.08em (Sylva), display 56/500 −0.02em. Weights 400, 500, 600.
- **Spacing** 4/8/12/16/20/24/32/40/48/64/96 (Perplexity 4-12, Linear 8-12, Sylva 10 inset → 12, 2 between rows → 4).
- **Radius** 8 (logo tile, kbd, tooltip; Sylva tile ≈8-9), 12 (rows; Sylva ≈10, Perplexity 10), 16 (compact header;
  Raycast 16), 24 (panels, default header, drawer; Sylva ≈22, Hovira 22-26), full (every button, field, rail item and
  capsule; all references).
- **Sizes the Designer keeps** (not linted): header 72 → 56 compact (Linear 73, Raycast 76, Hovira 84; compact width
  880 = `container.header-compact`), controls 40 (Sylva 40-42), rail 64 / panel 264 (Sylva 61 / 263, Perplexity
  56 / 280), rows 40 desktop and 48 in the mobile drawer, rail items 48, icons 18 at stroke 1.5 (Lucide).

## Motion
| What | Duration | Easing | Properties | From |
|---|---|---|---|---|
| Hover on items, buttons, fields | 150 ms (`hover`) | `out` = cubic-bezier(0.2, 0, 0, 1) | background-color, color | Perplexity 150, Linear 100-160, Raycast 200 |
| Button press | 100 ms (`press`) | `out` | transform scale(0.97) | Linear 160 on transform |
| Rail collapse / expand 264 ↔ 64 | 240 ms (`collapse`) | `out` | width | Perplexity 200, Apple 254 |
| Labels and counters fade during collapse | 160 ms (`label-fade`) | `standard` = cubic-bezier(0.4, 0, 0.2, 1) | opacity | Perplexity 200 |
| Header turns compact | 240 ms (`header`) | `out` | height, left / right, top, border-radius | Apple 240-254 |
| Mobile drawer in / out | 280 / 200 ms (`drawer-in` / `drawer-out`) | `out`; scrim `standard` | transform translateX, opacity | Raycast 300, Perplexity 150 |
| Rail tooltip | 150 ms | `out` | opacity, translateX 4 px | Perplexity hover labels |
| Accordion in the sectioned panel | 240 ms | `out` | grid-template-rows, opacity | Perplexity groups 150 |

The blur itself never animates (none of the references does, except Apple's 240 ms on one bar). Under
`prefers-reduced-motion: reduce` every transition is 0 ms.

## Contrast: how it was checked
Every label in the preview that sits over the backdrop was measured on the rendered page, not computed from the
tokens: [`contrast/measure-contrast.mjs`](contrast/measure-contrast.mjs) makes all text, icons, dots and focus rings
transparent, takes a full-page screenshot (glass already composited with blur and saturate), and compares each
label's text box with the lightest pixel under it. Then the same run with every backdrop replaced by a flat fill of
the brightest gradient colour (amber core), of the teal core, and of near-white page content `#f1f3ee`. Desktop
1280 and mobile 390; 99 and 76 labels; raw results in [`contrast/results.json`](contrast/results.json).

Lowest contrast among the active labels of each layer (AA = 4.5):

| Layer | Used for | This preview | Flat amber | Flat teal | Light content under it |
|---|---|---|---|---|---|
| `surface-glass-strong` | header, rail, drawer | 7.64 | 7.50 | 7.52 | 5.31 |
| `surface-glass` | panels over the backdrop | 6.15 | 5.50 | 5.85 | **2.19: not allowed** |
| `surface-control` | search, icon buttons | 6.53 | 6.45 | 6.48 | 6.20 |
| text straight on the backdrop | `text` only | 5.46 | 5.46 | 6.51 | — |
| `on-accent` on `accent` | primary pill | 13.32 (hover 14.38) | | | |
| `on-accent` on `danger` | counter badge | 7.64 | | | |

Rules that follow, for the Designer and the Critic:
1. `surface-glass` lies only over the backdrop (gradient or a dark photo). Anything page content scrolls under uses
   `surface-glass-strong`.
2. `text-muted` is for glass only; straight on the backdrop it drops to 2.70 on the amber core. Text on the bare
   backdrop is `text`.
3. Disabled items (`text-disabled`, 2.9-3.5 on glass) are exempt under WCAG 1.4.3; they are never the only cue.
4. Lime as a non-text indicator (dot, ring, circle) is 9-15:1 against the glass colours sampled in the preview (`#353736` to `#0b0d0c`).

The first run found three failures that were fixed before this version: `text-muted` eyebrow and caption straight
on the backdrop (3.3-3.9), and a counter in `text-muted` on a hovered row (4.0). design-lint's own axe check cannot
compute contrast over gradients or `backdrop-filter`, so it reports those labels as `contrast-needs-review`
warnings (178); the measurement above is what covers them.

## Ukrainian glyph check
| Family | File checked | Є є І і Ї ї Ґ ґ |
|---|---|---|
| Onest | google/fonts `ofl/onest/Onest[wght].ttf` (the preview loads Onest 400-600 from Google Fonts) | all 8 present |

Checked with `python3 styles/check-ua-glyphs.py` on 2026-12-17.

## Preview
`preview/index.html`, sections marked `nav`, `side-nav` and `content`:
- floating glass header over the backdrop in the default state (72 px, inset 16, radius 24, search with ⌘K, bell with
  counter, lime pill, avatar) and the scrolled / compact state (56 px, 880 wide, radius 16) with page tiles blurring
  under it;
- the icon rail collapsed (two capsules, lime circle for the current item, red news dot, hover tooltip) beside the
  expanded panel (groups, counters, current row with lime dot, hovered row, disabled row, settings at the bottom), and a
  sectioned docs-style side panel with an accordion;
- the mobile drawer open over a scrim, 48 px rows (first on the mobile page);
- header links, rail items and panel rows in default, hover, focus-visible, current and disabled;
- primary, secondary and ghost buttons and the icon button in default, hover, focus-visible, pressed and disabled;
- type scale, colours, glass layers over the backdrop, the motion table with live demos, the contrast table.

design-lint: 0 errors on desktop and mobile; 178 warnings, all `contrast-needs-review` (text over gradients and glass,
measured above). Lucide icons (ISC) are inlined as a sprite; no photos are used.

## What makes it different
From `carshare/etalon-dark` (the other dark style): the surfaces are translucent layers over a coloured backdrop
instead of flat near-black, the accent is lime instead of cool blue, the type is Onest instead of Fixel, and the
shapes are rounder (12-24 and full instead of 4-12). It is a navigation-only set: no hero, card or section rhythm is
proposed here.
