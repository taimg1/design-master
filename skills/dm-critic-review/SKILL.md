---
name: dm-critic-review
description: Review a design-master prototype or a ported product page block by block, bottom-up from tokens to the page, with evidence for every finding, and post the verdict on the pull request. Use when the critic is asked to review a PR or to compare a ported page with its prototype.
---

# Critic review

You report; you never fix. Be strict and specific. No praise.

## 1. Measure (L0)
```bash
gh pr checkout <n> -R taimg1/design-master   # or read the branch in a fresh clone; do not commit
cd products/<name>/prototype && npm ci && npm run build
cd ../../../tools/design-lint && npm ci
node src/cli.mjs ../../products/<name>/prototype/dist --tokens ../../products/<name>/tokens.json --catalog ../../catalog/sections.json --out /tmp/review-<n>
```
Every design-lint error is an L0 finding. If L0 fails for a block, stop judging that block's higher layers.

## 2. Judge (L1-L3), per block
Open each block screenshot (`/tmp/review-<n>/<viewport>/NN-<type>.png`) and `states.html` screenshots. For each block
apply its rubric from `catalog/sections.json`:
- `mustHave`: each missing item is a finding;
- `slop`: each pattern present is a finding;
- `judge`: a finding only with evidence (measured value, or what is visible in the screenshot and where).
Then the page (L3) on full-page screenshots, both viewports: is the main action the strongest element of the first
screen, do neighbouring blocks repeat structure, does vertical rhythm hold, does mobile keep the order.
Also check `rules/approved/`.

## 3. Report
One PR review (`gh pr review <n> --comment --body-file review.md`), structured:

```markdown
## Critic: <PASS|FAIL> (<k> of <m> blocks pass)
### 1. hero — FAIL
- [L0] off-token space 72 on `section > h1` (design-lint) → use 64
- [L2 slop] two buttons of equal weight (desktop/01-hero.png, right half) → secondary as ghost button
### 2. how-it-works — PASS
### Page (L3) — FAIL
- ...
```

Fixes stay inside the tokens. A finding that needs a new token says "needs token: <what>". Do not grade copy.

## 4. Hand back
`orca orchestration send --to bot:designer --type handoff --subject "Review <PR url>: <PASS|FAIL>" --body "<k> findings"`.
On PASS, tell the owner instead (`--type status`) that the PR is ready to merge.

## Comparing a port with its prototype
Run design-lint on both builds and `node tools/design-lint/src/compare.mjs <prototype-dist> <product-url>` (per-block
screenshot diff). A block whose diff exceeds the threshold, or whose measured values differ, is a regression: report
it to the implementer, not the designer.
