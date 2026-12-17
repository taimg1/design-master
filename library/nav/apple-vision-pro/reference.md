# Apple (Vision Pro page) — nav
Source: https://www.apple.com/apple-vision-pro/ (captured 2026-12-17, globalnav as of 2025-2026)
Kind: live reference · glass flyout and sticky product bar, light
Direction: light glass
Why it is strong: Two layers. The global bar is 44 px, 12 px/400 links at 80 % black, no fill at rest. Hovering a link
opens a flyout that grows the bar itself from 44 to 552 px and fills it #fafafc, while the rest of the page is covered
by a glass curtain (rgba(232,232,237,0.4) + `blur(20px)`): the page blurs out instead of being dimmed black. Column
heads and links rise 4 px and fade in on a stagger. Below it, a sticky product bar (52 px) appears once the global bar
scrolls away: rgba(250,250,252,0.8) with `backdrop-filter: saturate(1.8) blur(20px)`, product name 21/600 on the left,
12 px links and a blue "Buy" pill (radius 980) on the right.
Take: Curtain blur instead of a dark scrim; the flyout as an extension of the bar (one surface grows); staggered 4 px
rise for menu content; saturate + blur for light glass; a second sticky bar for page-level navigation.
Do not take: Apple's logo, product names, the blue #0071e3 as our accent.
Key values: palette #1d1d1f text, rgba(0,0,0,0.8) links, #fafafc flyout, curtain rgba(232,232,237,0.4), localnav
rgba(250,250,252,0.8); type SF Pro Text 12 px links, 17 px base, 21/600 product name; heights 44 global, 52 local, 48
mobile; radius 0 (bars), 980 (pills).
Motion:
- Flyout open (hover with intent delay): height 44→552 px and background transparent→#fafafc, 254ms cubic-bezier(0.4,0,0.6,1).
- Curtain: opacity 0→1, 320ms cubic-bezier(0.4,0,0.6,1), delay 80ms.
- Content: each column head opacity + translateY(-4px→0), 320ms ease, delays 80 / 160 / 200ms; links 320ms with delays
  120ms (elevated) and 280ms (small links).
- Link colour on hover: 320ms cubic-bezier(0.4,0,0.6,1).
- Localnav background and backdrop-filter: 240ms cubic-bezier(0.28,0.11,0.32,1); the bar itself snaps in (translateY
  -52→0, opacity 0→1) without a CSS transition when the global bar leaves.
- Mobile: the bar grows to full height (844 px) and fills #fafafc in 422ms cubic-bezier(0.4,0,0.6,1); the logo and search
  fade out in 240ms; the 28 px menu list rises 8 px and fades in, 240ms, delay 200ms (`mobile-menu.jpg`).
Frames: motion-01.jpg (bar at rest), motion-02.jpg (Mac flyout open over the curtain blur), motion-03.jpg (scrolled:
sticky product bar)
Gates: fresh yes · dated triggers 0 · slop triggers 0
