# Make disabled and loading look different from default and from each other, keep their outline on every surface, and give hover to every enabled control (links too) and to no disabled one
Layer: L1 · Section types: any (seen in `button`, `tabs`)
Approved: owner, 2026-12-18 (batch 1, PR #32)
Evidence: seen 3 times (3 PRs)
- [#16](https://github.com/taimg1/design-master/pull/16):
  - Round 1: the `on-photo` button looked the same in default, disabled and loading.
  - Round 2: the fix `enabled:hover:` removed hover from every `<a>` button link (`:enabled` never matches `<a>`).
- [#22](https://github.com/taimg1/design-master/pull/22) round 1:
  - The disabled `primary`, `secondary` and `ghost` used `bg-surface-alt` with no border on a `bg-surface-alt` tray, so the pill vanished.
  - Disabled KindTabs still changed on hover.
- [#25](https://github.com/taimg1/design-master/pull/25) round 1:
  - Light disabled buttons contrasted with the surface at 1.12:1 or 1:1.
  - `disabled={disabled || loading}` made loading pick up the disabled border, and the height jumped from 48 to 50 px.

Before: `rules/approved/img/2026-12-18-disabled-loading-hover-before.jpg` (#22 `cc5310e`, states.html button trays. The disabled primary, secondary and ghost have background `oklch(0.961 0 0)` on a tray of `oklch(0.961 0 0)`, with no visible border.)
After: `rules/approved/img/2026-12-18-disabled-loading-hover-after.jpg` (#22 `3b70a03`, a 1 px `border` on every disabled button; the trays are `bg` with a border.)
Why: a disabled control that disappears or looks active misleads, and a hover that silently dies on links goes unnoticed. Both came back after fixes in later rounds.
Check: design-lint state probe on `states.html`, as the critic already does by hand on #30 ("live hover audit"):
- Every enabled interactive element changes a computed colour, border or decoration on real mouse hover, and no `:disabled` or `aria-disabled` one does.
- The computed styles of disabled and loading differ from default and from each other.
- The disabled background or border differs from the colour of the surface behind it.
