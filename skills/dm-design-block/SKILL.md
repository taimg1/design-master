---
name: dm-design-block
description: Build a page block by block as a working code prototype in design-master, using only the product's tokens, with markers and all states, checked by design-lint before review. Use when the designer is asked to design or fix a page, a section or a component.
---

# Design a block

## Before you start
- Read `catalog/sections.json` for the block's rubric (`mustHave`, `judge`, `slop`), `catalog/layers.md`, the
  product's `products/<name>/tokens.json`, `rules/approved/`, and 2-3 references in `library/<section-type>/`.
- Write down in the PR description which references you follow and what you take from each.

## Prototype layout
`products/<name>/prototype/` is a Vite + React 19 + TypeScript + Tailwind v4 app:
- `src/tokens.css` is generated, never edited: `node tools/tokens/tokens-to-css.mjs products/<name>/tokens.json products/<name>/prototype/src/tokens.css`.
  It resets Tailwind's defaults, so only token utilities exist (`bg-surface`, `text-lg`, `p-24`, `rounded-md`).
  Spacing utilities are named by pixels: `p-24` is 24px. Arbitrary values (`p-[13px]`, `#hex`) are forbidden.
- One file per block: `src/sections/<Type>.tsx`, root element `<section data-section="<type>">`; components carry
  `data-component="<type>"` (types from `catalog/components.json`).
- shadcn/Radix may be used for behaviour (dialogs, menus, accordions); restyle every part with token utilities.
- `vite.config.ts` uses `base: './'` so `dist/` works from any path. `npm run build` must pass.
- `products/<name>/pages.json` lists the pages design-lint checks (`["index.html", "states.html"]`).
- `states.html` shows every interactive component of the page in every state side by side (default, hover,
  focus-visible, active, disabled, loading, error, empty), forced with data attributes, so states are reviewed
  without interaction.
- Copy in the product's language, plausible and specific (real cities, realistic prices). Images: real photos with
  a licence that allows it (e.g. Unsplash) at a fixed aspect ratio; no AI illustrations, no 3D blobs.

## Check before review
```bash
cd tools/design-lint && npm ci
node src/cli.mjs ../../products/<name>/prototype/dist --tokens ../../products/<name>/tokens.json --catalog ../../catalog/sections.json --out out/<name>
```
Fix until there are no errors on both viewports. Look at every block screenshot in `out/` yourself before handing over:
design-lint measures values, not composition.

## Hand over
Branch `design/<name>-<block>`; pull request into `dev` with the lint summary and block screenshots. Then
`orca orchestration send --to bot:critic --type handoff --subject "Review <PR url>" --body "<what to review>"`.
When the critic returns findings, answer each in the PR (fixed in <commit> / question), push, and hand back.
Two rounds without a pass on the same finding: ask the owner.
