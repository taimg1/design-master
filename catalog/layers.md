# Layers and review order

The Critic reviews bottom-up. A higher layer is not judged while a lower one fails: fixing a section composition on
top of wrong tokens is wasted work.

| Layer | What | How it is checked | Fails when |
|---|---|---|---|
| L0 Tokens | colors, type scale, weights, spacing, radii, shadows, motion | `tools/design-lint`, no model | any `off-token`, `font-not-rendered`, `gradient` or `contrast` error |
| L1 Components | `data-component` elements and their states | design-lint values + Critic with screenshots of states | a state is missing or inconsistent across instances; touch target under 44px on mobile; focus not visible on a real Tab; keyboard trapped outside a user-opened modal |
| L2 Sections | `data-section` blocks against their rubric in `sections.json` | Critic, per block, with evidence | a `mustHave` item is missing; a `slop` pattern is present; a `judge` item fails with evidence |
| L3 Page | hierarchy, rhythm, flow between blocks, mobile | Critic on full-page screenshots, both viewports | the main action is not the strongest element of the first screen; neighbouring blocks repeat structure; vertical rhythm breaks; horizontal overflow or a broken row at 768 px (tablet) |

## Evidence rules for the Critic

- Every finding names the block (`data-section` index and type), the layer, and its evidence: a measured value from
  the design-lint report, or a screenshot path plus what is visible there.
- A fix stays inside the product's tokens. A finding that needs a new token says so explicitly; tokens change only in
  their own change approved by the owner.
- Verdict per block: `pass` or `fail`. A page passes when every block passes and L3 passes.
- No praise, no style opinions without a rubric line or a measured value behind them.
