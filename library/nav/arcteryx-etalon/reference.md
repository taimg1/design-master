# Arc'teryx — nav
Source: https://www.arcteryx.com/ (captured 2026-12-16, redesign ~2025)
Kind: owner-etalon · Source: owner pick 2026-12-15
Owner note (#09): "interesting menu section" — scope: navigation / mega menu
Direction: precision utility
Why it is strong: At rest the nav is a floating white bar inset from the edges (≈42px each side, radius 4px) over the hero. Clicking a top item snaps the bar to full width and drops a mega panel: a left rail (All women's, Featured list, Collection list), three category columns with bold group heads (14px/700) and plain links (14px), and a promo photo card on the right third with its own headline and CTA. On mobile the menu is a full-screen sheet of 24px items with a round close button at the bottom and a store/help bar.
Take: Floating inset bar that becomes edge-to-edge when opened; panel = rail + 3 columns + one promo card; full-screen 24px list on mobile with a bottom close FAB.
Do not take: Their categories, campaign photo and the red sale colour.
Key values: palette #1a1a1a, #333333, #ffffff, #000000, #cccccc; type 14, 16, 10, 22 px desktop / 24, 14, 10 px mobile, weights 400, 700, family Helvetica Now Display, elan-itc-pro, helvetica-now-display; spacing 16, 8, 24, 32, 64, 4, 42.23, 38 px; radius 0, 5, full
Motion:
- Trigger: click on a top-level item (hover only bolds the label, nothing opens). On click the label turns bold and a close icon replaces the utilities at once; the bar and panel follow.
- Bar: margin-left/right 42.23px→0 and width 93.4%→100%, 200ms linear; nav margin-top 16px→0, 200ms linear.
- Bar corners and fill: border-radius 4px→0 and background transparent→solid, 200ms linear, delay 200ms.
- Panel: max-height 0→800px, 200ms linear, delay 400ms — so the bar settles first, then the panel drops; the page behind is dimmed.
- All curves are linear; the choreography comes from the 0 / 200 / 400ms delay chain, not from easing.
Frames: motion-01.jpg, motion-02.jpg, motion-03.jpg, motion-04.jpg (floating bar at rest; bar full width, panel starting to drop; panel half open; panel open)
Gates: fresh yes · dated triggers 0 · slop triggers 0
