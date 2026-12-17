# Hovira Energy (concept) — side-nav
Source: owner screenshot `source.webp`, a still from a screen recording by @_code_and_chill_ on Threads
(https://www.threads.com/share/JX5xuRJQ1; the share links refuse automated access with HTTP 429, so the video itself was
not opened). Captured 2026-12-17 from the owner's file; a concept shot, not a live product.
Kind: owner-etalon · Source: owner pick 2026-12-17
Owner note: navigation in the look of this dashboard (dark glass panels, an icon rail, a floating header with search,
pill buttons); navigation only, for regular sites.
Direction: dark glass (new; not one of the research 8.2 directions)
Why it is strong: The side navigation is not a column but two short floating capsules of icons that sit outside the
content panel, over a heavily blurred photo. Each capsule is a dark pill (≈67 px wide) with icons on a ≈63 px pitch;
the current page is a filled green circle (≈53 px) inside the capsule, so the active state is a shape, not a colour
on text. A round chevron button closes the lower capsule, hinting that the group expands.
Take: Rail split into short capsules by purpose (primary pages, then system pages) with a ≈25 px gap; icon-only items on
a fixed pitch; the active item as a filled circle in the accent colour; a round "more" button at the capsule's end; the
rail floating ≈23 px off the content panel instead of being attached to it.
Do not take: Their green as our accent, the house photo, the dashboard cards, and the browser toolbar at the top (it is
a mock of visionOS Safari, not part of the site).

Measured from the still (frame 2000×1183 px; CSS values assume the recording shows a 1440 px-wide window, scale 0.72;
treat every size as ±10 %):

| Part | Frame px | ≈CSS px | Notes |
|---|---|---|---|
| Upper capsule | 93 × 355 | 67 × 256 | fully rounded ends (radius ≈ half the width); 4 items |
| Lower capsule | 93 × 285 | 67 × 205 | 3 items + round chevron button (≈43, fill #3f3f3f) |
| Gap between capsules | 35 | 25 | |
| Gap rail → content panel | 32 | 23 | rail floats outside the panel |
| Item pitch | 88 | 63 | |
| Icon | ≈26 | ≈19 | outline, ≈1.5 px stroke, white |
| Active item | ⌀ 74 | ⌀ 53 | solid green #2f8151 (oklch 0.53 0.104 153), icon white |
| Notification dot | ⌀ 10 | ⌀ 7 | red, top-right of the bell icon |

Glass, estimated: capsule fill #1f221f-#212121, nearly opaque dark (est. 85-90 % black over the photo); the content panel
behind is far more transparent (#3d3830 where it lies over the warm wall, #1f2733 over the blue window: the same panel
takes the colour of what is behind it, so it is translucent, est. 50-60 % dark tint). The photo behind is blurred until
no edge survives: backdrop blur est. ≥ 30 px CSS. A faint light rim on the panel top edge (#3f3735 against #3d3830)
suggests a 1 px inner highlight of about 5-8 % white. Soft dark shadow under the capsules, offset down.
Cannot be measured from a still: the exact blur radius and saturation, the alpha values, the shadow spread, whether the
rail expands to labels and how (no expanded state is shown), hover and press states, and any motion (durations,
easing). Video compression smears thin borders, so the rim value is an estimate.
Key values: palette #212121 capsule, #2f8151 active, #3f3f3f secondary round button, white icons; radius full
(capsules and buttons); spacing 23, 25, 63 (pitch); sizes 67 rail width, 53 active circle, 43 secondary button, 19 icon.
Gates: fresh yes (2026 concept) · dated triggers 0 · slop triggers 0 (concept UI, but a deliberate system: one radius
family, one accent, consistent pitch)
