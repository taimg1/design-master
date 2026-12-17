# Sylva CRM (concept) — side-nav
Source: owner screenshots `source-expanded.webp` and `source-collapsed.webp`, stills from screen recordings by
@_code_and_chill_ on Threads (https://www.threads.com/share/GJEW_v26H and https://www.threads.com/share/EKtu7e0IM; HTTP
429 to automated access, the videos were not opened). Captured 2026-12-17; a concept shot, not a live product.
Kind: owner-etalon · Source: owner pick 2026-12-17
Owner note: a side rail that collapses to icons, dark glass panels, lime accent pills. Navigation only, for regular sites.
Direction: dark glass
Why it is strong: One panel, two states. Expanded (`desktop.png`): a floating rounded panel ≈263 px wide, inset ≈18 px
from the window, with the logo and a round collapse button on top, a "Spaces" group of two-line items with pastel
square icon tiles, a "Menu" group of one-line items, and settings, help and a dark-mode switch at the bottom. Collapsed
(`collapsed.png`): an icon-only capsule ≈61 px wide that starts below the header; the logo turns into a stacked
workspace switcher (three tiles in a pill) in the header row, and the page content reflows left into the freed space.
The active item is a lighter translucent row with a lime dot after its label (expanded) or a soft round highlight with
the same lime dot (collapsed); red dots mark items with news in the rail.
Take: Expanded and collapsed as the same component; small caps group labels; 40 px rows with 18 px icons; the active row
as a lighter glass fill plus a small accent dot (not a coloured bar); counters as small grey pills on the right; the
collapse toggle in the panel's top-right corner; the switcher moving into the header when the panel collapses.
Do not take: Their workspace names, the pastel tile colours as a palette, the CRM menu items.

Measured from the stills (frames 2000 px wide; CSS assumes a 1440 px window, scale 0.72; ±10 %):

| Part | Frame px | ≈CSS px | Notes |
|---|---|---|---|
| Expanded panel | 365 wide, top at 30 from the content edge | 263 wide, inset 18-22 | radius ≈22 (corner of ≈30 frame px) |
| Collapsed rail | 85 wide | 61 wide | rounded top, starts under the header row |
| Logo tile | 44 | 32 | lime #d3ef57, radius ≈8 |
| Collapse button | ⌀ 44 | ⌀ 32 | fill #354247, panel-split icon |
| Group label | cap height ≈11 | 11 px caps, tracked ≈ +0.08em | grey ≈55 % white |
| Space item | 72 tall | 52 tall | icon tile 40 × 40, radius ≈9, pastel fill (#91c9fe, #c8ee55, #ffa38a); 15 / 12 px two lines |
| Menu item | pitch 58, active 56 tall | pitch 42, row 40 | icon ≈18 outline; label ≈15 px medium |
| Active row | — | 40 tall, radius ≈10, inset 10 from the panel edge | fill #464b47 (oklch 0.41 0.009 152) over panel #1e1e1b-#313433; lime dot ⌀ 5 after the label |
| Counter | ⌀ 26 | ⌀ 19 pill | grey fill #808581 at low alpha, 11 px numerals |
| Dark-mode switch | 52 × 30 | 37 × 22 | lime track #b1c651-#caee52, dark knob |
| Collapsed item | pitch 67 | pitch 48 | active: round highlight ⌀ ≈43 (#414c50) + lime dot; red dots ⌀ 6 for news |
| Header switcher (collapsed) | 120 × 54 | 86 × 39 | three 24 px tiles stacked in a dark pill |

Glass, estimated: the panel is dark and translucent: its fill reads #1b2b2c at the top (teal background behind),
#313433 mid-height and #0d0d08 at the bottom (dark background), so the colour comes from what is behind it; est. 60-70 %
dark tint over a strongly blurred backdrop (est. 24-40 px blur, no edges survive). Edge: a hairline lighter rim
(≈1 px, ≈6-10 % white) on the panel and on the active row. Text is white; secondary text ≈60 % white.
Cannot be measured from a still: the collapse animation (duration, easing, whether labels fade before the width
changes), the exact blur, alpha and shadow, the hover state, keyboard focus, the mobile layout.
Key values: palette lime #caee52 (oklch 0.89 0.182 121), panel #1e1e1b-#313433, active #464b47, counter #808581, white
text; radius ≈22 panel, ≈10 row, ≈9 tile, full for buttons; sizes 263 / 61 panel widths, 40 row, 48 collapsed pitch, 18
icon, 32 logo; spacing 10 row inset, 2 between rows, ≈20 between groups.
Gates: fresh yes (2026 concept) · dated triggers 0 · slop triggers 0
