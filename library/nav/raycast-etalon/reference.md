# Raycast — nav
Source: https://www.raycast.com/ (captured 2026-12-16, redesign ~2025)
Kind: owner-etalon · Source: owner pick 2026-12-15
Owner note (#19): "also interesting" — scope: whole page
Direction: precision utility
Why it is strong: Dark translucent bar with a 16px-radius outline, links in 14px/500 grey #9c9c9d, white 'Download' pill on the right.
Take: Rounded outlined bar, grey links, one light pill.
Do not take: Their logo.
Key values: palette #9c9c9d, #ffffff, #e6e6e6, #2f3031; type 14 px desktop / 14 px mobile, weights 500, family Inter; spacing 8, 12, 16, 32, 24 px; radius 0, 6, 16, 8
Glass and motion (added 2026-12-17 for the navigation gallery, read from the live page at 1440 × 900):
- Bar: 1204 × 76 px, floating 16 px from the top and 118 px from each side; fill linear-gradient(137deg,
  rgba(17,18,20,0.75) 4.87%, rgba(12,13,15,0.9) 75.88%) with `backdrop-filter: blur(5px)`; border 1px
  rgba(255,255,255,0.06); inner top highlight `inset 0 1px 1px rgba(255,255,255,0.15)`; radius 16.
- Links: 14/500 #9c9c9d → white on hover, 200ms ease-in-out. The bar does not shrink or hide on scroll.
- Mobile: the floating bar itself grows into the menu sheet: height 58→611 px, 300ms ease (`transition: height 0.3s,
  transform 0.3s`); the burger turns 180° and its lines cross in 500ms ease, one line fades in 250ms. See
  `mobile-menu.jpg`.
Gates: fresh yes · dated triggers 0 · slop triggers 1 (dark glow cards (it is the product's own UI, not a fake mockup))
