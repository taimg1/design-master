# Nothing — nav
Source: https://nothing.tech/ (captured 2026-12-17, UK store, redesign ~2025). A region dialog ("Are you in the right
place?") and a consent sheet were removed before measuring; frames still show the region dialog at the bottom.
Kind: live reference · floating frosted bar with mega panel, hides on scroll
Direction: light glass / industrial
Why it is strong: A frosted bar (708 × 50 px, radius 4, centred) floats under a thin yellow promo strip; the fill is
rgba(255,255,255,0.8) with `backdrop-filter: blur(45px)`, so the product photo behind turns into soft light. Hovering a
category opens a second frosted panel of the same width below a small gap (product tiles + a column of category
buttons), revealed top-down with a clip-path. Scrolling down slides the whole header out; scrolling up brings it back.
Take: Strong blur (45 px) with 80 % white for a bright glass; a bar narrower than the page; the mega panel as a second
glass sheet with a gap, not glued to the bar; hide-on-scroll-down / show-on-scroll-up.
Do not take: The dot-matrix logo, the yellow promo colour #ffc700, Geist Mono caps as our nav type.
Key values: palette rgba(255,255,255,0.8) glass, #040404 text, #ffc700 strip; type Geist Mono 13 px caps (11 px in the
strip), weight 400; bar 708 × 50 desktop, inset 8 px on mobile (390 → 374 wide, 90 px header with the strip); radius 4;
spacing 8, 16, 20.
Motion:
- Mega panel: clip-path inset(0 0 100% round 4px)→inset(0 round 4px), 300ms ease-in-out; content fades in 250ms ease-out.
- Hide on scroll down: header transform none→translateY(-100%), 476ms cubic-bezier(0.4,0,0.2,1); the same back on scroll
  up. (While the panel is open the transition is set to 2154ms, so the header does not jump away under the cursor.)
- Links: opacity 1→0.6 on hover, 150ms cubic-bezier(0.4,0,0.2,1).
- Mobile menu: not captured (the consent layer kept the menu button from opening it headless).
Frames: motion-01.jpg (bar at rest), motion-02.jpg (Audio mega panel open), motion-03.jpg (scrolled down: header hidden),
motion-04.jpg (scrolled up: header back)
Gates: fresh yes · dated triggers 0 · slop triggers 0
