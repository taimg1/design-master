# Keep every control reachable by Tab from page load: trap focus only in a modal the user opened, and never make visible navigation `inert` or `aria-hidden`
Layer: L1 · Section types: nav, side-nav (any block with a drawer or a showcase)
Approved: owner, 2026-12-18 (batch 1, PR #32)
Evidence: seen 2 times (2 PRs)
- [#14](https://github.com/taimg1/design-master/pull/14) round 1: the hide-on-scroll nav set `aria-hidden="true"` and `inert` after the hero. With no nav landmark and no way to Tab into it, a keyboard user could not reach navigation while reading, and the phone «Меню» was inert.
- [#30](https://github.com/taimg1/design-master/pull/30) round 1: the contained desktop showcase on s3 opened its drawer with a focus trap on mount. 16 Tabs from load stayed inside the drawer, so the skip link, «Закрити шухляду», «Уся галерея», main and the footer were out of reach.

Before: `rules/approved/img/2026-12-18-keyboard-reachable-before.jpg` (#30 `4a6dfd9`, s3.html at 1280, 16 Tabs from load. All 16 stops are inside the drawer; the last focus, dashed, is «Каталог».)
After: `rules/approved/img/2026-12-18-keyboard-reachable-after.jpg` (#30 `d078eaa`, same 16 Tabs. The skip link comes first, focus leaves the drawer and ends on «Закрити шухляду».)
Why: the catalog `modal` rule asks for a focus trap. Applied to something the user did not open, or to a bar hidden while scrolling, that rule locks keyboard users out of the page.
Check: add a design-lint check, `keyboard-trap`. From load, it presses Tab (number of focusable elements + 2) times. Focus must reach the last focusable element in document order and must not cycle inside one container. With the page scrolled to the middle, the `nav` landmark must still be in the accessibility tree. Refine the rule in `catalog/components.json` for `modal`: "focus trap only while open, and only after the user opened it".
