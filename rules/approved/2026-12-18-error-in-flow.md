# Put a field's error message in the flow, directly under that field: never absolute over neighbouring content, and never open a popover over the headline
Layer: L1 (also L2: search) · Section types: hero (any form)
Approved: owner, 2026-12-18 (batch 1, PR #32)
Evidence: seen 2 times (2 PRs)
- [#13](https://github.com/taimg1/design-master/pull/13) round 1:
  - The «Оберіть дату повернення» alert sat under «Місто», 75 px left of the invalid «Дати» field.
  - Submitting with an error also opened the calendar popover over the h1.
- [#25](https://github.com/taimg1/design-master/pull/25) round 1:
  - The `tablet:absolute` alert overlapped the hero's proof strip by 21 px.
  - On states.html, it ran 5 px into the next specimen.

Before: `rules/approved/img/2026-12-18-error-in-flow-before.jpg` (#25 `298ec5b`, index.html at 1280, return date missing. The alert spans y 698–736 and the proof strip starts at 715, a 21 px overlap over «Перевірені власники».)
After: `rules/approved/img/2026-12-18-error-in-flow-after.jpg` (#25 `2e1bab7`, the alert is in the flow under the form, with 24 px clear above the proof strip.)
Why: an error placed by absolute positioning is checked only in the one layout where it was drawn. At other widths it covers content or points at the wrong field.
Check: add a design-lint state probe for every `[role=alert]` on states.html, or after submitting an empty form:
- Its box must not intersect another text box.
- Its left edge must be within its field's column.

Add to the hero/search `mustHave` in `catalog/sections.json`: "errors shown next to the field, in flow".
