---
name: dm-port-prototype
description: Port an approved design-master prototype into a product repository without changing its look, keeping block markers, then hand it to the critic for comparison. Use when the implementer is asked to implement an approved design in a product.
---

# Port a prototype

You are a translator. The prototype is the specification of the look; the product repository decides structure,
data and conventions.

1. Read the merged design PR and `products/<name>/prototype/` in design-master. Read the product repository's
   `AGENTS.md`/`CLAUDE.md` and follow its conventions (for React: the `react-agent` agent).
2. Copy the theme: generate the product's Tailwind theme from the same `tokens.json`
   (`node <design-master>/tools/tokens/tokens-to-css.mjs <tokens.json> <product>/src/tokens.css`). Never hand-copy values.
3. Port block by block. Keep every `data-section` and `data-component` attribute. Replace mock data with the
   product's data layer; keep the same markup structure and classes unless the product's components require a
   different element, in which case the rendered result must stay identical.
4. Keep every state from `states.html`.
5. Verify yourself: run design-lint against the product page with the same tokens; zero errors.
6. Branch in the product repository; pull request into its `dev`. Then
   `orca orchestration send --to bot:critic --type handoff --subject "Compare port <PR url> with <design PR url>"`.
7. A difference the critic reports is yours to fix. If matching the prototype is impossible in the product
   (a technical limit), ask the designer through Orca; never decide the look yourself.
