# Raycast — showcase
Source: https://www.raycast.com/ (captured 2026-12-16, redesign ~2025)
Kind: owner-etalon · Source: owner pick 2026-12-15
Owner note (#19): "also interesting" — scope: whole page
Direction: precision utility
Why it is strong: The real app window inside a macOS desktop frame, with a dock of five feature icons below; picking an icon swaps the window content and a one-line caption.
Take: Real product UI in a device frame with a tab dock.
Do not take: Their UI.
Key values: palette #ffffff, #2f3031, #8c8c91, #434345, #9dbad8; type 13, 41, 11, 12, 18, 14 px desktop / 13, 41, 11, 12, 18, 14 px mobile, weights 400, 500, 350, family Apple Color Emoji, Inter; spacing 8, 12, 16, 4, 6, 2, 1, 10 px; radius 0, full, 12, 10; image ratios (w/h) desktop 1.64 · mobile 0.8
Motion:
- Feature cards slide in: translateY(50px) translate(10px) scale(0.9)→none, 700ms cubic-bezier(0.215,0.61,0.355,1), staggered.
- Tab backdrop slides 300ms ease; keyboard keys light up opacity 0.2→1, 400ms cubic-bezier(0.23,1,0.32,1).
Gates: fresh yes · dated triggers 0 · slop triggers 1 (dark glow cards (it is the product's own UI, not a fake mockup))
