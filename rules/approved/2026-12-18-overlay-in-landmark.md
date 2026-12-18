# Render every popover, menu and panel inside its block's landmark and `data-section`, with a name, a unique id on its trigger's `aria-controls`, and Escape and outside-click to close
Layer: L1 · Section types: nav, hero (and any block with an overlay)
Approved: owner, 2026-12-18 (batch 1, PR #32)
Evidence: seen 3 times (3 PRs)
- [#13](https://github.com/taimg1/design-master/pull/13) round 1: the date-picker popover was mounted outside `[data-section]` (`unmarked`) and had no `aria-label`. axe found 40 violations while it was open.
- [#22](https://github.com/taimg1/design-master/pull/22) round 1: a hardcoded `id="nav-cars-panel"` appeared 3 times on states.html, which broke `aria-controls`.
- [#25](https://github.com/taimg1/design-master/pull/25) round 1: the «Міста» mega panel was rendered outside `<nav>`, which is axe `region`. The trigger had `aria-controls: null`, and a click outside left the panel open.

Before: `rules/approved/img/2026-12-18-overlay-in-landmark-before.jpg` (#25 `298ec5b`, index.html at 1280: «Міста» opened, then a click outside the panel; the panel is still open. `aria-controls` is null and the panel is outside nav.)
After: `rules/approved/img/2026-12-18-overlay-in-landmark-after.jpg` (#25 `2e1bab7`, same steps; the panel closes. `aria-controls="_r_0_"`, and the panel is inside nav.)
Why: design-lint and axe run only on the default state, so open overlays go unchecked. Their faults (unmarked, landmark, ids) surfaced only when the critic opened them by hand.
Check: let design-lint open overlays before measuring: an `--open <selector>` option, or a convention that states.html shows each overlay open. Add a `duplicate-id` error. Rubric line in `catalog/components.json` for `menu`: a unique id on the trigger's `aria-controls`; Escape and outside-click close it.
