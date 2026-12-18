# Never give one element two utilities that set the same property in the same state: make variant and state classes either/or
Layer: L1 · Section types: any (seen in `search-bar`, `item-card`, `button`)
Approved: owner, 2026-12-18 (batch 1, PR #32)
Evidence: seen 3 times (2 PRs)
- [#16](https://github.com/taimg1/design-master/pull/16) round 1: `aria-invalid:outline-danger` and `focus-visible:outline-focus` were on the same trigger. The one emitted later in the CSS won, so focus disappeared on an invalid field.
- [#22](https://github.com/taimg1/design-master/pull/22):
  - Round 1: the forced hover card had both `decoration-transparent` and `decoration-current`. `.decoration-transparent` won the cascade, so the specimen had no underline.
  - Round 2: `border-transparent` in the button base outweighed `border-border-strong` on `ghost`, so every ghost button lost its outline.

Before: `rules/approved/img/2026-12-18-no-conflicting-utilities-before.jpg` (#22 `cc5310e`, states.html card «hover». Its class list holds `decoration-transparent … decoration-current`; computed `text-decoration-color: rgba(0,0,0,0)`.)
After: `rules/approved/img/2026-12-18-no-conflicting-utilities-after.jpg` (#22 `3b70a03`, `forceState === 'hover' ? 'decoration-current' : 'decoration-transparent'`; the computed colour is the text colour.)
Why: with Tailwind, the order in the generated stylesheet decides between two classes for one property, not their order in `className`. The result looks right in the source and wrong in the browser, and it shows up as regressions after review fixes.
Check: add a design-lint check, `class-conflict`, run on the built page. For each element, map its classes to (variant prefix, CSS property) using the compiled stylesheet. Two classes with the same pair are an error, which names both classes. Rubric line for the critic: base classes set widths and layout only, and colours belong to the variant.
