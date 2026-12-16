# Byredo — hero
Source: https://www.byredo.com/ (captured 2026-12-16, redesign ~2025)
Kind: owner-etalon · Source: owner pick 2026-12-15
Owner note (#08): "very nice intro hero animation, keep it in mind" — scope: hero entrance animation
Direction: warm editorial
Why it is strong: A full-screen vertical story: six full-bleed still-life scenes stacked in a vertical carousel (Swiper, vertical); the BYREDO wordmark is fixed above them and stays still while the scenes slide under it, so each step reads as a cut in a film. A small product card for the current scene rides in at the bottom-right.
Take: Scene-by-scene full-screen hero driven by the wheel/swipe, a fixed wordmark over moving imagery, a per-scene product card that arrives after the cut, a thin vertical progress on the right.
Do not take: Their wordmark, holiday photography and the scroll-hijack on desktop for a page that has more below the hero.
Key values: palette #ffffff, #000000; type 12, 16 px desktop / 13, 9, 10 px mobile, weights 400, family byredoSans; spacing 8, 12, 32, 16, -84 px; radius 0, full, 4; image ratios (w/h) desktop 1.6, 1 · mobile 0.46, 1
Motion:
- Trigger: wheel or swipe over the hero (the page itself does not scroll; each wheel step = one scene).
- Scene change: swiper-wrapper transform, 600ms, ease (getAnimations: CSSTransition transform 600ms ease).
- Wordmark: fixed, not part of the slides — it does not move; the scene slides up behind it.
- Product card: the current card drops away as the cut starts; the next one rises translateY(100%)→0, 300ms, delay 750ms, ease-in-out — after the cut has finished; a 'Free shipping & returns' strip sits above it.
- Pagination: vertical bullets on the right edge, top/transform 200ms ease; the active bullet scales 0.5→1.
- Timer: a bar under the card grows scaleX 0→1 over 5000ms linear (autoplay timer for the card).
- Load: the wordmark paints first over white, the photo fills in next, then the card rises (seen in a fresh-load recording, 2026-12-16).
Frames: motion-01.jpg, motion-02.jpg, motion-03.jpg, motion-04.jpg (scene 1 with its card; card gone as the cut starts; mid-cut; scene 2 with its card risen)
Gaps: No separate splash intro played on a fresh load (checked in headless Chromium and in Google Chrome, with and without consent). The entrance and scene cut above are what the site served on 2026-12-16; if the owner saw a different intro it was not served to us.
Gates: fresh yes · dated triggers 0 · slop triggers 1 (scroll-jacking inside the hero)
