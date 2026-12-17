# Sylva CRM (concept) — nav
Source: owner screenshots [`../../side-nav/sylva-crm-etalon/source-expanded.webp`](../../side-nav/sylva-crm-etalon/source-expanded.webp)
and [`source-collapsed.webp`](../../side-nav/sylva-crm-etalon/source-collapsed.webp), stills from screen recordings by
@_code_and_chill_ on Threads (https://www.threads.com/share/GJEW_v26H, https://www.threads.com/share/EKtu7e0IM; HTTP 429
to automated access). Captured 2026-12-17; a concept shot, not a live product.
Kind: owner-etalon · Source: owner pick 2026-12-17
Owner note: floating header with search, pill buttons with a lime accent. Navigation only, for regular sites.
Direction: dark glass
Why it is strong: The header has no bar at all: a breadcrumb on the left and a cluster of floating controls on the right
sit straight on the page glass. The cluster is a search pill with a ⌘K key chip, one lime "+ New" pill (the only
saturated object on the screen), a round bell with a coral counter, and a round avatar — four controls of one height
(≈40-42 px) and one shape family. When the side panel collapses (`collapsed.png`) the header spans the full width and
takes the workspace switcher on its left.
Take: A barless header (controls float, no background strip) for dark glass pages; one accent pill as the single primary
action; the search pill with a keyboard hint; all controls the same height; round icon buttons with a small counter.
Do not take: The CRM breadcrumb, the coral as a second accent (it is a notification colour only), the portrait.

Measured from the stills (frame 2000 px wide; CSS assumes a 1440 px window, scale 0.72; ±10 %):

| Part | Frame px | ≈CSS px | Notes |
|---|---|---|---|
| Search pill | 365 × 55 | 263 × 40 | fill #323d3e translucent; search icon 18; 14 px placeholder at ≈60 % white; ⌘K chip 28 × 20 |
| Primary pill | 120 × 59 | 86 × 42 | lime #caee52 (oklch 0.89 0.182 121), dark text 15 px medium, "+" icon |
| Icon button | ⌀ 55 | ⌀ 40 | fill #29363b; coral counter ⌀ 16 (#ba6949-#ff8a6a range, compressed) |
| Avatar | ⌀ 60 | ⌀ 43 | photo, thin light ring |
| Gap between controls | 15-20 | 11-14 | |
| Breadcrumb | — | ≈16 px, 60 % white separator | |
| Secondary pill (page header) | 128 × 55 | 92 × 40 | "Reports": dark glass #343941 + chart icon; beside the lime "New deal" pill 112 × 42 |

Glass, estimated: controls are darker translucent fills (#29363b-#343941) over a blurred page; a hairline lighter rim on
the dark pills. The lime pill has no rim and no glow; a soft shadow under it is too faint to measure from the still.
Cannot be measured from a still: hover, press and focus states, any motion, whether the controls stick on scroll, the
mobile header.
Key values: palette lime #caee52 primary, #29363b-#343941 dark controls, white text, coral counter; radius full; sizes 40
control height (42 for the primary), 263 search width, 11-14 gaps.
Gates: fresh yes · dated triggers 0 · slop triggers 0
