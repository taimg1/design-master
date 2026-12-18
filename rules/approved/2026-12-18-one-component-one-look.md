# Build each component type once and reuse it: every instance of a type has the same affordance, height and radius
Layer: L1 · Section types: any (seen with `select` and `button` in catalog-grid, audience-split, states pages)
Approved: owner, 2026-12-18 (batch 1, PR #32)
Evidence: seen 5 times (5 PRs)
- [#13](https://github.com/taimg1/design-master/pull/13) round 1: the sort `select` had only a leading icon; the search `select` had a trailing chevron.
- [#14](https://github.com/taimg1/design-master/pull/14) round 1: the owner car-class `select` kept the native arrow, pressed against the pill's curve.
- [#16](https://github.com/taimg1/design-master/pull/16) round 1: states.html rebuilt the sort select by hand with no icons (0 SVGs, 179 px wide) instead of using the real one (2 SVGs, 211 px wide).
- [#22](https://github.com/taimg1/design-master/pull/22) round 1: on phones, the label stretched to 358 px while the select stayed 206 px, so the chevron sat 120 px outside the pill.
- [#25](https://github.com/taimg1/design-master/pull/25) round 1: `primary` and `secondary` buttons were 48 px tall and `ghost` 50 px, side by side.

Before: `rules/approved/img/2026-12-18-one-component-one-look-before.jpg` (#22 `cc5310e`, catalog-grid sort at 390. The select's box is dashed; its right edge is at 222 px and the chevron's at 358 px.)
After: `rules/approved/img/2026-12-18-one-component-one-look-after.jpg` (#22 `3b70a03`, the chevron ends at 206 px, inside the pill.)
Why: when an instance is copied or styled locally, it drifts from the others, and the critic has to find each copy again on every page.
Check: add a design-lint check, `component-drift`. It groups visible `[data-component]` by type and `data-variant`, and compares height (for the same size), border radius, border width and icon count.
- A group with different signatures is a warning that lists the instances.
- An icon outside the box of its own control is an error.

Rubric line in `catalog/components.json` for `select`: a trailing chevron inside the control on every instance.
