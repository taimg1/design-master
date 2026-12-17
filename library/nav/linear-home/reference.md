# Linear — nav
Source: https://linear.app/ (captured 2026-12-17, redesign ~2025-2026: "Introducing the new Linear" banner live)
Kind: live reference · glass header, dark
Direction: dark glass / precision utility
Why it is strong: The canonical dark glass bar. The header is a full-width 73 px strip whose fill is a vertical gradient
rgba(11,11,11,0.8)→rgba(21,21,21,0.76) under `backdrop-filter: blur(20px)`, closed by a 1 px rgba(255,255,255,0.08)
bottom hairline; a `::before` fades #08090a→transparent behind it so the bar melts into the page at the top. Links are
13 px/400 grey #8a8f98 in 32 px pill hit-areas (radius 9999, 12 px side padding); hover only lights the pill to
rgba(255,255,255,0.08) and the text to #f7f8f8. One light pill (#e5e5e6, 13/510, dark text) is the only filled object.
Product and Resources open a dropdown inside the same glass (motion-02). The page under it starts as an inset rounded
frame (clip-path inset 8 px, radius 12) that settles to full width as you scroll (scroll-driven animation).
Take: Gradient glass recipe (0.76-0.8 alpha + blur 20 + 8 % white hairline); grey links in pill hit-areas with a
translucent hover fill; one light pill CTA; dropdown in the same glass layer; inset rounded page frame under the bar.
Do not take: Their logo, the purple announcement link colour (#5e6ad2), the product screenshots.
Key values: palette #08090a, #8a8f98, #e5e5e6, #f7f8f8, hover rgba(255,255,255,0.08), hairline rgba(255,255,255,0.08);
type Inter Variable 13 px, weights 400/510; height 73 desktop / 65 mobile; spacing 8, 12; radius full (links, CTA), 6
(logo hit-area).
Motion:
- Link hover: color and background 100ms cubic-bezier(0.25,0.46,0.45,0.94).
- Buttons/CTA: border, background, color, shadow, opacity, transform 160ms, same curve.
- Bar: border-color and background 100ms, same curve; no shrink or hide on scroll (sticky, height stays 73).
- Page frame: clip-path inset(64px 8px 0 round 12px 12px 0 0)→inset(64px 0 0), scroll-driven (duration auto, linear).
- Mobile menu: full-screen dark sheet, content fades in 180ms ease (`mobileMenuIn`); the burger morphs to a cross in
  160ms (bars translateY(-3.5px)→rotate(45deg)). See `mobile-menu.jpg`.
Frames: motion-01.jpg (at rest), motion-02.jpg (Product dropdown open), motion-03.jpg (scrolled: bar stuck at top, glass
over content)
Gates: fresh yes · dated triggers 0 · slop triggers 1 (dark zinc look, but this is the original system, not a copy)
