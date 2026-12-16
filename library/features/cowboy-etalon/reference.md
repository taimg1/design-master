# Cowboy — features
Source: https://cowboy.com/ (captured 2026-12-16, redesign ~2025)
Kind: owner-etalon · Source: owner pick 2026-12-15
Owner note (#15): "very interesting site for a benchmark" — scope: whole page, benchmark
Direction: urban mobility
Why it is strong: 'Packed full of tech': a white card with a long list of features in 44px/400 where only the current one is dark and the rest are pale, next to a photo card that changes with it (ratio ~0.83).
Take: Scroll-lit feature list paired with one changing image.
Do not take: Their photos.
Key values: palette #1d1d1d, #ffffff, #1c1c1c; type 44, 14, 20 px desktop / 36, 20 px mobile, weights 400, family SuisseIntl; spacing 6, 12, 8, 40, 20, 270, 360 px; radius 0, 8; image ratios (w/h) desktop 0.83 · mobile 0.89
Motion:
- The list is scroll-driven: each word span goes rgba(29,29,29,0.15)→#1d1d1d with a 100ms colour transition as you scroll; the matching photo swaps.
- Section headers reveal on scroll: h2, then h3, then the CTA, each opacity 600ms and transform 900ms, cubic-bezier(0.49,0.025,0.685,1), staggered 0 / 300 / 600ms.
Gates: fresh yes · dated triggers 0 · slop triggers 0
