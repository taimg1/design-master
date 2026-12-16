# Mercury — features
Source: https://mercury.com/ (captured 2026-12-16, redesign ~2025)
Kind: owner-etalon · Source: owner pick 2026-12-15
Owner note (#20): "interesting site for a benchmark" — scope: whole page, benchmark
Direction: precision utility
Why it is strong: 'Everything you do with money': an accordion of four products on hairlines on the left, a product UI panel on the right that follows the open item; on mobile the panel moves above the list.
Take: Hairline accordion driving one product visual.
Do not take: Their UI screens.
Key values: palette #c3c3cc, #afb1cd, #ededf3, #171721, #afb4cd; type 16, 24 px desktop / 14, 21 px mobile, weights 480, 400, family arcadia, arcadiaDisplay; spacing 32, 12, 1, 490, 24, 4, -1, 40 px; radius 0, full, 4; image ratios (w/h) desktop 1.6 · mobile 1.78, 1.94
Motion:
- Tab panels: incoming fadeInTabTranslate (translate 0 5px→0 + opacity, 300ms ease-in-out), outgoing fadeOutBlur (blur + opacity, 500ms cubic-bezier(0.25,0.46,0.45,0.94)).
Gates: fresh yes · dated triggers 0 · slop triggers 0
