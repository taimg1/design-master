# Show keyboard focus on a real Tab, not only on the forced state in states.html
Layer: L1 · Section types: any (seen in hero search, catalog-grid tabs, nav search)
Approved: owner, 2026-12-18 (batch 1, PR #32)
Evidence: seen 3 times (3 PRs)
- [#16](https://github.com/taimg1/design-master/pull/16) round 1: on an invalid date field, `aria-invalid:outline-danger` came after `focus-visible:outline-focus` in the built CSS, so focus looked the same as the unfocused error.
- [#22](https://github.com/taimg1/design-master/pull/22) round 1: the KindTabs scroller (`overflow-x-auto`, which forces `overflow-y: auto`) clipped 4 px off the top and bottom of the focus ring.
- [#30](https://github.com/taimg1/design-master/pull/30) round 1: `outline-none` on the search input won over the base `:focus-visible` rule, so a live Tab showed nothing. The ring appeared only on the `data-force="focus-visible"` specimen.

Before: `rules/approved/img/2026-12-18-focus-visible-live-before.jpg` (#30 `4a6dfd9`, h1.html at 1280, search input reached by Tab. `:focus-visible` is true; the label outline is `3px none`.)
After: `rules/approved/img/2026-12-18-focus-visible-live-after.jpg` (#30 `d078eaa`, same steps; the label outline is `2px solid` focus.)
Why: a states page can force a ring that real keyboard use never produces. A keyboard user then cannot see where they are, and the states page reports a pass.
Check: add a design-lint check, `focus-not-visible`. It presses Tab through each page and, for every focused element, compares a screenshot of its box (plus 4 px) focused with the same box blurred. If no pixel changes, it is an error. If the ring is cut by an ancestor whose overflow is not `visible`, it is also an error. Rubric line for the critic: a forced `data-force` state is not evidence of focus.
