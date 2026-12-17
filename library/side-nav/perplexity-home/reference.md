# Perplexity — side-nav
Source: https://www.perplexity.ai/ (captured 2026-12-17, signed out, sidebar as of 2026)
Kind: live reference · collapsible sidebar → icon rail, dark
Direction: dark utility
Why it is strong: The cleanest live example of one sidebar with two widths. Expanded it is 280 px: logo, then two round
32 px icon buttons (search, collapse) in the top-right corner; 32 px rows with 16 px icons and 14 px labels, inset 12 px
from the edge with radius 10; collapsible groups (Teammates, Projects, Sessions) with 12 px headers. Collapsed it is a
56 px icon rail with the same rows centred; hovering an icon in the rail shows its label as a flyout. The width animates
in 200ms and the labels fade in the same 200ms, so nothing reflows mid-way.
Take: 280 / 56 widths; the collapse toggle in the top-right corner of the panel; 32 px rows with 10 px radius inset 12 px;
labels fading with the width; collapsible groups with a chevron; hover flyout labels in the rail.
Do not take: Their teammate promo card, the brand teal.
Key values: palette #15171b panel, #dbdee3 text, 65 % text for icon buttons, 14 % white border colour; type pplxSans
14 px (labels), 12-13 px (group heads), weights 350/450; widths 280 / 56; row 32; icon button 32; radius 10 (rows), full
(icon buttons), 12-20 (cards); spacing 4, 6, 8, 12.
Motion:
- Collapse/expand: aside width 280↔56, 200ms cubic-bezier(0.2,0,0,1); labels opacity 200ms cubic-bezier(0.4,0,0.2,1).
- Groups: grid-template-rows and opacity 150ms cubic-bezier(0.4,0,0.2,1) (accordion without a height measure).
- Rows: colour and background 150ms cubic-bezier(0.4,0,0.2,1); buttons 300ms cubic-bezier(0,0,0.2,1).
- A spring is used for small icon swaps: transform 520ms cubic-bezier(0.34,1.45,0.64,1), second bar delayed 35ms.
- Mobile: the sidebar becomes a drawer: slides from translateX(-100%) in 150ms ease with an overlay fade 150ms
  cubic-bezier(0.16,1,0.3,1) (`mobile-menu.jpg`). No side navigation is visible at 390 px until it opens, so there is no
  `mobile.png`.
Frames: motion-01.jpg (expanded), motion-02.jpg (collapsed to the 56 px rail), motion-03.jpg (rail with a hover label)
Gates: fresh yes · dated triggers 0 · slop triggers 0
