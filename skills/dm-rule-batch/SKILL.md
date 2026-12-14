---
name: dm-rule-batch
description: Turn the difference between what bots produced and what was finally accepted into rule proposals with before/after screenshots, batched for the owner. Use weekly or when 5-10 candidate rules have accumulated.
---

# Rule batch

## Find candidates
For each merged design pull request since the last batch: compare the Designer's first commit with the merged
version (`git diff <first>..<merge> -- products/`), and read the Critic's findings. A candidate rule is a
correction that would apply to other blocks or products, not a one-off fix.

## Write a proposal
`rules/proposed/<yyyy-mm-dd>-<slug>.md`:

```markdown
# <Rule in one imperative sentence>
Layer: L0|L1|L2|L3 · Section types: <types or "any">
Evidence: <PR links and findings where it happened>; seen <n> times
Before: <screenshot path>  After: <screenshot path>
Why: <what goes wrong without it, in one or two sentences>
Check: <how to verify it: a design-lint check (existing or to add), or a rubric line for the critic>
```

A rule seen again in a later batch gets `seen` increased — it is a stronger candidate. Prefer rules that become
measurable checks.

## Batch
Pull request into `dev` titled `rules: batch <date>` listing every proposal with its before/after pair. The owner
answers yes/no per rule. Approved rules move to `rules/approved/`; a rule with a measurable check also gets that
check added to design-lint or to `catalog/sections.json` in a follow-up. Rejected proposals are deleted with the
reason in the PR.
