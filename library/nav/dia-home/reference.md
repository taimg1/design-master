# Dia (The Browser Company) — nav
Source: https://www.diabrowser.com/ (captured 2026-12-17, site ~2025). Arc, the company's earlier browser, now serves
only "A farewell to Arc" at arc.net, so Dia stands in for the "Arc browser site" candidate.
Kind: live reference · floating centred pill
Direction: light glass / warm editorial
Why it is strong: The navigation is one small floating capsule centred at the top (≈307 × 52 px, 28 px from the top):
logo mark + three 16 px links, nothing else. The download button is a separate capsule at the far right; the left is
empty. The capsule is near-opaque #f8f8f8 with a 1 px rgba(0,0,0,0.08) border and a two-layer soft shadow
(0 2px 8px rgba(0,0,0,0.06), 0 0 2px rgba(0,0,0,0.04)) and backdrop blur; it does not change on scroll, it simply floats
over whatever passes (motion-02).
Take: A short centred pill for sites with three or four sections; the primary action detached into its own capsule;
border + double soft shadow instead of a heavy shadow.
Do not take: The ABC Oracle typeface, the yellow hero, the Dia logo.
Key values: palette #f8f8f8 pill, #000 text, border rgba(0,0,0,0.08), shadow 0 2px 8px rgba(0,0,0,0.06) + 0 0 2px
rgba(0,0,0,0.04); type ABC Oracle 16/400 desktop, 48/300 mobile menu; pill 307 × 52, CTA 176 × 48; radius 16 at 1280
(a second load at 1440 reported 30 with blur 24 px instead of 12: the values vary by load or breakpoint); spacing 16, 24.
Motion:
- Links: opacity 200ms cubic-bezier(0.4,0,0.2,1) on hover. No scroll behaviour.
- Page enter: main fades in 400ms cubic-bezier(0.87,0,0.13,1).
- Mobile menu: a white rounded sheet (radius 20) with 48 px/300 links; nav fades in after 500ms delay, items 400ms with
  400ms delay, buttons at 600ms, all cubic-bezier(0.77,0,0.175,1) (`mobile-menu.jpg`).
Frames: motion-01.jpg (pill over the hero), motion-02.jpg (scrolled: pill floating over a product card)
Gates: fresh yes · dated triggers 0 · slop triggers 0
