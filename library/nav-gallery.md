# Navigation gallery

Headers and side navigation for regular websites, in the look of the owner's three dashboard stills (dark glass
panels, an icon rail that collapses, a floating header with search, pill buttons with a lime accent). Owner decision
2026-12-17: navigation only, not a dashboard; this is a separate gallery, and the variants the owner picks later become
catalog components. No tokens are proposed here.

Live sites measured 2026-12-17 with `tools/design-lint/src/measure.mjs` (desktop 1280×800, mobile 390×844) and read
while running: computed styles (including `::before` layers), `document.getAnimations()` polled every frame, and screen
recordings at 1440×900 of which only a few frames are kept. Owner etalons are stills, measured from the pixels.

## References

| Reference | Kind | Contributes | Filed |
|---|---|---|---|
| Hovira Energy (concept) | owner-etalon | side nav: icon capsules floating beside the content, active item as a filled circle | [side-nav](side-nav/hovira-energy-etalon/) |
| Hovira Energy (concept) | owner-etalon | header: inset glass bar inside the glass panel, dark search pill as the strongest object | [nav](nav/hovira-energy-etalon/) |
| Sylva CRM (concept) | owner-etalon | side nav: one panel, expanded 263 px and collapsed 61 px; group labels, lighter active row + lime dot | [side-nav](side-nav/sylva-crm-etalon/) |
| Sylva CRM (concept) | owner-etalon | header: no bar; search pill with ⌘K, one lime pill, round icon buttons, all 40-42 px | [nav](nav/sylva-crm-etalon/) |
| [Linear](https://linear.app/) | live | header: dark gradient glass, blur 20, 8 % hairline; pill hit-areas; dropdown in the same glass | [nav](nav/linear-home/) |
| [Raycast](https://www.raycast.com/) | owner-etalon (2026-12-15), glass added | header: floating inset bar, radius 16, inner highlight; on mobile the bar grows into the menu | [nav](nav/raycast-etalon/) |
| [Dia](https://www.diabrowser.com/) | live | header: short centred floating pill, CTA in its own capsule | [nav](nav/dia-home/) |
| [Nothing](https://nothing.tech/) | live | header: frosted bar narrower than the page, mega panel as a second glass sheet, hides on scroll | [nav](nav/nothing-home/) |
| [Apple, Vision Pro page](https://www.apple.com/apple-vision-pro/) | live | header: flyout grows the bar, page blurs under a glass curtain; sticky product bar with saturate + blur | [nav](nav/apple-vision-pro/) |
| [Arc'teryx](https://www.arcteryx.com/) | owner-etalon (2026-12-15) | header: floating inset bar that snaps edge to edge when the mega panel opens (0/200/400ms chain) | [nav](nav/arcteryx-etalon/) |
| [On](https://www.on.com/en-us/) | owner-etalon (2026-12-15) | header: transparent bar that turns solid on pointer-enter; panel slides in 30 px | [nav](nav/on-etalon/) |
| [Perplexity](https://www.perplexity.ai/) | live | side nav: 280 ↔ 56 px collapse in 200ms, labels fade with the width, hover labels in the rail | [side-nav](side-nav/perplexity-home/) |
| [Material Design 3 site](https://m3.material.io/components) | live | side nav: 88 px rail, icon over label, 56 × 32 pill indicator, hover drawer, FAB on top | [side-nav](side-nav/material3-components/) |
| [Linear Docs](https://linear.app/docs) | live | side nav: sidebar in the page colour, 32 px rows, grouping by space alone | [side-nav](side-nav/linear-docs/) |

Considered and not filed: arc.net (now only "A farewell to Arc"; Dia replaces it), Vercel (header turns solid #fafafa
on scroll, no glass; docs sidebar without collapse), Cursor (solid header), Spotify web (its library panel collapses only
when signed in), YouTube (guide 240 → mini guide 72 is an instant swap with no motion; light and generic), Apple
Developer docs (sidebar toggle did not respond headless). Gallery and AI-template sites were not used.

What cannot be measured for the etalons: they are stills from Threads videos (the share links answer HTTP 429 to
automated access, so the videos were not opened). Blur radius, alpha, shadows, hover and focus states and every
duration are estimates or unknown; sizes assume the recording shows a 1440 px window (±10 %).

## Shared traits

### Glass recipe

| | Fill | Backdrop | Edge | Shadow | Radius |
|---|---|---|---|---|---|
| Linear header | gradient rgba(11,11,11,0.8)→rgba(21,21,21,0.76) | blur(20px) | bottom 1px rgba(255,255,255,0.08) | none | 0 |
| Raycast bar | gradient 137° rgba(17,18,20,0.75)→rgba(12,13,15,0.9) | blur(5px) | 1px rgba(255,255,255,0.06) | inset 0 1px 1px rgba(255,255,255,0.15) | 16 |
| Apple product bar | rgba(250,250,252,0.8) | saturate(1.8) blur(20px) | none | none | 0 |
| Apple curtain (under menu) | rgba(232,232,237,0.4) | blur(20px) | — | — | — |
| Nothing bar and panel | rgba(255,255,255,0.8) | blur(45px) | none | none | 4 |
| Dia pill | #f8f8f8 (opaque) | blur(12-24px) | 1px rgba(0,0,0,0.08) | 0 2px 8px rgba(0,0,0,0.06), 0 0 2px rgba(0,0,0,0.04) | 16 (30 on one load) |
| Sylva panel (est.) | dark, ≈60-70 % over the photo | ≥24 px, no edges survive | ≈1px, 6-10 % white | soft, unmeasurable | ≈22 panel, ≈10 rows |
| Hovira capsules (est.) | dark, ≈85-90 % | ≥30 px | ≈1px, 5-8 % white | soft, below | full |

Dark glass in the live sites is 0.75-0.9 alpha near-black, often as a gradient rather than a flat fill, with 5-20 px blur
and a white edge of 6-8 % (a hairline or an inset 1 px highlight at 15 %). Light glass is 0.8 white with 20-45 px blur,
and Apple adds saturate(1.8) so the colour behind stays alive. The etalons look more transparent than any live site
(the panel takes the colour of the photo behind it); to get that, the backdrop must be a photo or a gradient, not a flat
page colour.

### Rail and sidebar widths

| | Expanded | Collapsed | Item height | Item radius | Icon |
|---|---|---|---|---|---|
| Sylva (est.) | 263 | 61 | 40 (52 two-line) | ≈10 | ≈18 |
| Hovira (est.) | — | 67 capsule | 63 pitch, 53 active circle | full | ≈19 |
| Perplexity | 280 | 56 | 32 | 10 | 16 |
| Material 3 | drawer on hover | 88 | 60 (item), 32 (indicator) | 100 (indicator) | 24 |
| Linear Docs | 280 | — | 32 | 8 | 16 |

Expanded widths cluster at 260-280 px, collapsed rails at 56-88 px (icon-only 56-67, icon-over-label 88). Rows are 32 px
in the dense live sidebars and 40 px in the etalon; the active state is never a coloured side bar: it is a lighter fill
(Sylva, Perplexity hover, Linear), a pill behind the icon (Material) or a filled circle (Hovira), often with a small
accent dot (Sylva).

### Header sizes

Bars are 44 (Apple), 50 (Nothing), 52 (Dia pill), 73 (Linear), 76 (Raycast) px tall; the etalon header controls are
40-42 px and the Hovira bar ≈84. Floating bars sit 16-46 px from the top and are narrower than the page (Raycast
1204/1440, Nothing 708/1440, Dia pill 307 wide). Every live header and both etalons use pill or round controls (radius
full or 980) for links' hit-areas, CTAs and icon buttons; the only square-ish bars are Nothing (4) and Arc'teryx (4-5).

### Motion

| Behaviour | Duration | Easing | Seen at |
|---|---|---|---|
| Link hover (colour or fill) | 100-200ms | cubic-bezier(0.25,0.46,0.45,0.94) Linear; ease-in-out Raycast; cubic-bezier(0.4,0,0.2,1) Dia, Nothing | all |
| Sidebar collapse/expand (width) | 200ms | cubic-bezier(0.2,0,0,1) | Perplexity |
| Labels fade during collapse | 200ms | cubic-bezier(0.4,0,0.2,1) | Perplexity |
| Rail hover cue (icon weight 400→600) | 200ms | cubic-bezier(0.2,0,0,1) | Material 3 |
| Menu/flyout opens (bar grows) | 254ms desktop, 300-422ms mobile | cubic-bezier(0.4,0,0.6,1) Apple; ease Raycast | Apple, Raycast |
| Mega panel reveal | 300ms | ease-in-out (clip-path top-down) Nothing; ease-out + 30 px slide On; linear 0/200/400 chain Arc'teryx | Nothing, On, Arc'teryx |
| Menu content stagger | 320ms each, delays 80-280ms, 4 px rise | ease | Apple |
| Glass curtain behind a menu | 320ms, delay 80ms | cubic-bezier(0.4,0,0.6,1) | Apple |
| Hide on scroll down / show on scroll up | 476ms | cubic-bezier(0.4,0,0.2,1) | Nothing |
| Scroll shrink | none found: Linear, Raycast, Dia keep their height; Linear's page frame un-insets on scroll instead | scroll-driven | Linear |
| Mobile drawer | 150-250ms slide from the left | ease / linear | Perplexity, YouTube (considered) |

Durations stay short: 100-200ms for state changes, 200-320ms for anything that opens, about 0.5s only for hiding the
header. The curves are decelerating standard curves (cubic-bezier(0.2,0,0,1) and (0.4,0,0.2,1)); springs appear only on
small icon swaps (Perplexity, 520ms cubic-bezier(0.34,1.45,0.64,1)). None of the sites animates the blur itself, except
Apple's 240ms transition on the product bar's backdrop-filter.

## What each part of the brief can draw on

- **Floating header with search:** Sylva header (barless cluster, ⌘K search pill, one lime pill) for the composition;
  Raycast and Hovira for an inset glass bar; Dia for a short centred pill; Nothing for a bar with a detached glass mega
  panel.
- **Side rail that collapses to icons:** Sylva for the look (dark glass, group labels, lime dot); Perplexity for the
  mechanics (280 ↔ 56, 200ms, labels fade with the width, toggle in the corner, hover labels); Material 3 for an
  icon-over-label rail with a pill indicator and a hover drawer; Hovira for capsules that float beside the content.
- **Dark glass:** Linear and Raycast recipes (0.75-0.9 near-black, blur 5-20, 6-8 % white edge, inset highlight) over a
  photo or gradient backdrop so the translucency shows.
- **Lime accent pills:** only in the etalons (#caee52, oklch 0.89 0.182 121); no live reference uses lime. Every live
  header keeps one filled pill as the single primary action (Linear light pill, Apple blue Buy, Dia Download, Raycast
  Download), which is how the lime pill works in Sylva too.
