# On — nav
Source: https://www.on.com/en-us/ (captured 2026-12-16, redesign ~2025)
Kind: owner-etalon · Source: owner pick 2026-12-15
Owner note (#04): "interesting site, looks good, good elements and animations" — scope: whole page: components, motion
Direction: precision utility
Why it is strong: Transparent bar over the hero with only three words in the centre (Shop, Sports, Explore, 20px/700) and four icons on the right; everything else lives in the mega panel, so the first screen stays a photograph.
Take: Three-word primary nav centred, icon-only utilities, a panel of large stacked text links instead of dense columns; the white-on-hover flip.
Do not take: The On logo and the AI badge.
Key values: palette #ffffff, #000000; type 20, 8 px desktop, weights 700, family On, On Semi Mono; spacing 16, 4, 32, 2, 26.62, 42.62, 40, 265.38 px; radius 0, full, 2
Motion:
- Header over the hero is transparent with white text; on pointer-enter it turns solid white and text flips white→black — color/stroke 300ms ease-out, delay 100ms (getAnimations).
- Active top item: 1px underline grows from the left — background-size 0%→100% 1px, 200ms ease.
- Mega panel: opacity 0→1 and translateX(-30px)→0, 300ms ease-out; its large links (Women, Men, Kids, Shop all…) arrive one after another, light grey→black (stagger visible in frames, ~60-80ms apart).
- Trigger: hover on Shop / Sports / Explore. Most common curve in On's stylesheets: .5s cubic-bezier(.25,1,.5,1) (ease-out-quart).
Frames: motion-01.jpg, motion-02.jpg, motion-03.jpg (panel entering after hover on Shop; the page behind is blank in the recording because the newsletter modal was removed)
Gaps: Mobile: the bar collapses into a sticky strip that the headless capture could not shoot; only desktop is filed.
Gates: fresh yes · dated triggers 0 · slop triggers 0
