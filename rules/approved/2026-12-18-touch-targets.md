# Make every control on a phone at least 44×44 px, including logos, phone links, sliders and calendar arrows
Layer: L1 · Section types: any (seen in nav, hero, audience-split, footer)
Approved: owner, 2026-12-18 (batch 1, PR #32)
Evidence: seen 4 times (4 PRs, 11 findings)
- [#13](https://github.com/taimg1/design-master/pull/13) round 1: the logo link measured 78.2×31.2 px; all 34 buttons in the open date picker were under 44 px (days and month arrows 40×40, «Готово» 81×38).
- [#14](https://github.com/taimg1/design-master/pull/14) round 1: the owner earnings range slider measured 294×40 px.
- [#22](https://github.com/taimg1/design-master/pull/22) round 1: the logo was 65.9×39.2, the menu phone link 117.6×18 and the slider 262×40. In the footer, the phone link was 201.6×31.2, the legal links were 40.8 px tall, and «Блог» (31.7 px) and «Viber» (34.3 px) were too narrow.
- [#25](https://github.com/taimg1/design-master/pull/25) round 1: the menu phone link was 100.8×40.8 and the calendar month buttons 42×42.

Before: `rules/approved/img/2026-12-18-touch-targets-before.jpg` (#22 `cc5310e`, footer at 390 px. A red box marks a target under 44 px: 6 of the 30 targets are under 44.)
After: `rules/approved/img/2026-12-18-touch-targets-after.jpg` (#22 `3b70a03`, 0 of 30 under 44 px.)
Why: `catalog/layers.md` already sets the 44 px minimum, but nothing measures it. It failed in 4 of the 6 design PRs, and each time it cost a full critic round on small, secondary controls that the designer had not sized.
Check: add a design-lint check, `touch-target`. On the mobile viewport, every visible `a[href]`, `button`, `input`, `select`, `textarea` and `[role=button|tab|link]` whose box is under 44 px in either dimension is an error. A link inside running text is exempt (WCAG 2.5.8 inline exception). The report names the element and its size.
