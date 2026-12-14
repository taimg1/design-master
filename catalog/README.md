# catalog

The shared anatomy. The same types index the reference library (`library/<section-type>/`), the Critic's rubrics and
the markers in prototypes.

| File | What |
|---|---|
| `sections.json` | Closed list of section types (`data-section`). Each has `purpose`, `mustHave`, `judge` and `slop` lists — the rubric the Critic applies per block |
| `components.json` | Component types (`data-component`) and the states every interactive component must have |
| `layers.md` | Review order L0 tokens → L1 components → L2 sections → L3 page, and the evidence rules |

Adding a type: one change that adds the entry with a full rubric. design-lint reads `sections.json` and reports any
other `data-section` value as `unknown-type`.
