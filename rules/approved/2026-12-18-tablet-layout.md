# Design the 768 px width on purpose: start desktop-only rows at `desktop:` and keep 0 px horizontal overflow at 768
Layer: L3 (also L2) · Section types: any (seen in nav, locations, side-nav content)
Approved: owner, 2026-12-18 (batch 1, PR #32)
Evidence: seen 3 times (3 PRs)
- [#13](https://github.com/taimg1/design-master/pull/13) round 1: at 768 the nav showed two outline pills of equal weight and different heights («Знайти авто» 38 px, «Меню» 46 px) next to «Увійти».
- [#14](https://github.com/taimg1/design-master/pull/14) round 1: `tablet:col-span-2` combined with `tablet:aspect-4/3` made the Lviv tile 688×516 px, more than twice the height of the tiles below it.
- [#30](https://github.com/taimg1/design-master/pull/30) round 1, four times:
  - The full desktop bars began at `tablet:`, with overflow of 129 px (index), 24 px (h1) and 61 px (h2); the CTA and avatar were cut off.
  - On s1, the 3-column grids beside a 264 px sidebar overflowed by 1 px, and their badges spilled out of the cards.

Before: `rules/approved/img/2026-12-18-tablet-layout-before.jpg` (#30 `4a6dfd9`, index.html at 768: `scrollWidth − innerWidth = 129 px`, primary CTA cut at the right edge.)
After: `rules/approved/img/2026-12-18-tablet-layout-after.jpg` (#30 `d078eaa`, desktop bar starts at `desktop:`, overflow 0 px.)
Why: design-lint and the screenshots cover only 1280 and 390. The 768 width was missed in three PRs, and fixing it took a second round every time.
Check: add `tablet` (768×1024) to design-lint's default viewports, and add a check, `overflow-x`. An error when `document.documentElement.scrollWidth > innerWidth`, or when any `[data-section]` descendant extends past the viewport. Rubric line for the critic: at 768, no tile or control is more than twice the size of its row neighbours unless the brief asks for it.
