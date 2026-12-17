# Material Design 3 site — side-nav
Source: https://m3.material.io/components (captured 2026-12-17 in dark mode, site redesigned 2025 with M3 Expressive)
Kind: live reference · navigation rail with a hover drawer
Direction: expressive utility
Why it is strong: A permanent 88 px rail: a 56 px search FAB (radius 16, filled #553f5d) on top, then seven 80 × 60
destinations, each a 24 px icon over a 12/500 label. The current destination is an indicator pill 56 × 32 (radius 100,
#45455a) behind the icon, not a highlighted row. Hovering a destination opens a drawer of its sub-pages next to the rail
(motion-02), so the rail stays compact and the tree is one hover away. Hover also thickens the icon (variable font
weight 400→600) instead of changing colour much.
Take: 88 px rail with icon-over-label items; the 56 × 32 pill indicator; the primary action as a FAB at the top of the
rail; a hover drawer for second-level pages; weight change as the hover cue.
Do not take: Google Symbols / Google Sans, the M3 purple tones, the colourful hero art.
Key values: palette #211f21 rail on #141314 page, #cbc4cc labels, #e2e0fb active label/icon, #45455a indicator, #553f5d
FAB; type Google Sans 12/500 labels, icons 24; rail 88, item 80 × 60, indicator 56 × 32, FAB 56; radius 100 (indicator),
16 (FAB), 4 (item focus); spacing 2, 4, 10, 14.
Motion:
- Hover: icon font-variation-settings ("wght" 400→600) and label ("GRAD" 0→50), 200ms cubic-bezier(0.2,0,0,1).
- Drawer: appears next to the rail over about 200ms (read from video at 20 fps); no CSS transition or Web Animation was
  reported for it, so it is script-driven and its curve is unknown.
- Elsewhere on the site: cards morph radius and background in 300ms cubic-bezier(0.2,0,0,1) — the site's single curve.
- Mobile: a top bar with a menu button; the drawer opens as a rounded sheet with 16 px rows and the active row as a full
  pill (`mobile-menu.jpg`). No rail at 390 px, so there is no `mobile.png`.
Frames: motion-01.jpg (rail at rest, Components active), motion-02.jpg (hover on Styles: drawer open)
Gates: fresh yes · dated triggers 0 · slop triggers 0
