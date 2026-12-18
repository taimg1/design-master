# Pilot report

Owner review of the design-bot pilot against `docs/contract.md`, written 2026-12-18. Each stage lists what was built,
where it lives, and where the work deviated from the plan. The owner gives feedback per stage.

## Done criteria

| # | Criterion | State | Evidence |
|---|---|---|---|
| 1 | Four bots with SOUL.md, agreed models, restrictions verified | Done (plus a fifth bot for an A/B trial) | `bots/`, PRs #3, #5-#7, #23-#24 |
| 2 | Catalog with rubrics, token schema, ≥3 measured references per landing section type | Done | `catalog/`, `tokens/`, `library/`, PRs #2, #10, #18, #20, #26 |
| 3 | Model-free PR checks: tokens, AA contrast, markers | Done, green on every merged PR | `tools/design-lint`, workflow `design-lint`, PR #1 |
| 4 | Landing through the full loop, ported, critic confirms the match | Done | PRs #12-#16, #22; `taimg1/carshare-demo` PR #1 (critic MATCH 10/10 + 15/15) |
| 5 | At least one rule batch reviewed by the owner | Done: batch 1, all 10 rules approved 2026-12-18; rubric lines in `catalog/`, design-lint checks pending | PRs #32, #34, `rules/approved/` |
| 6 | Owner verdict "not generic AI output" without manual rework | Open | owner |

Four-role trial: not failed. The first port took one rework round (critic DIFF, then MATCH); the re-port after the
redesign matched on the first review. The owner did not have to step in between Designer and Implementer.

## Stage 0: repository foundation

Repo structure, README, `AGENTS.md`, `docs/contract.md`. Knowledge lives as files; a decision exists only in a PR.

## Stage 1: design-lint and CI (PR #1)

`tools/design-lint` turned from the spike's measuring script into a CLI: renders a page in Chromium at desktop and
mobile, checks every value against the product tokens, WCAG AA contrast, `data-section` / `data-component` markers and
catalog types. CI runs `check-tokens` and `lint-products` on every PR.

Deviation: contrast over gradients and glass cannot be computed from the DOM and comes out as `contrast-needs-review`
warnings. The critic and the librarian measure it on rendered pixels instead (navigation gallery, PR #29/#30).

## Stage 2: catalog and token schema (PR #2)

25 closed section types with `purpose / mustHave / judge / slop` rubrics, ~30 component types with required states,
the layer order L0 tokens → L1 components → L2 sections → L3 page, and the token schema. Later extended deliberately:
`side-nav` (PR #27), a measured rule for glass nav bars (PR #27), a blur scale (PR #28), named letter spacings (PR #15).

## Stage 3: bots, restrictions and skills (PRs #3, #5-#9)

SOUL.md per role, per-role deny lists, role skills (`skills/dm-*`), linked into Orca bot folders by
`scripts/link-bots.sh`.

Deviations:
- Antigravity ignores Claude deny lists, so the critic's limits are enforced by one global agy PreToolUse hook
  (`bots/critic/agy-guard.py`, owner-approved), which picks a profile by the session folder. It was extended to
  designer-gemini (PR #23) and fixed after a live test found `git -C <dir> push` slipping through (PR #24).
- Known false positive: a message whose text quotes a push to `dev` is denied; the bot rephrases.
- Skills are linked per bot folder rather than installed globally.

## Stage 4: references and styles (PRs #8, #10, #11, #18, #20, #21)

First pass: measured references for the landing's section types, three style proposals, the owner picked warm
editorial (PR #12). The owner judged the result "not slop, but feels like 2018" and asked for deeper research (PR #8,
done by the critic's engine on the owner's request) and then for real benchmark sites: the owner picked 11 of 22
sites, the librarian filed 46 references from them (PR #20, `library/etalons.md`), and the owner picked the
etalon-light style (PR #21).

Deviation: the style was replaced once, after the first landing was built; the warm-editorial work stays in history.

## Stage 5: Designer + Critic (PRs #13, #14, #16, #17, #22)

| PR | What | Critic rounds |
|---|---|---|
| #13 | Landing part A: nav, hero, catalog grid | 2 |
| #14 | Part B: how-it-works, trust, audience split, locations | 2 |
| #16 | Part C: testimonials, FAQ, footer, states page, mobile | 3 (one regression in round 2) |
| #22 | Full redesign in etalon-light | 3 (one regression in round 2) |

PR #19 (rework in the warm style) was closed as superseded by #22.

Repeating findings: missing or invisible states (focus-visible, disabled), regressions in shared components when one
block is fixed, and layout breaks at tablet width. These feed rule batch 1.

## Stage 6: Implementer and demo repo (`taimg1/carshare-demo`)

Demo repo scaffolded (React 19, Vite, TS strict, Tailwind v4, shadcn), the implementer ported the landing, the critic
compared it block by block with the prototype: DIFF then MATCH for the first port, MATCH on the first review for the
re-port of #22. Merged into the demo repo's `dev` with the owner's yes. design-lint gives the same result on the port
and on the prototype.

## Beyond the plan

- **A/B trial of the Designer role** (PR #23 bot, PR #25 draft): designer-gemini (Antigravity `gemini-4-neon-xhigh`)
  rebuilt the same landing blind to #22. Critic: 2 rounds (8 findings, then PASS) against 3 for the Claude designer;
  design-lint 0 warnings against 26/44. The blind side-by-side is with the owner; the verdict is pending. #25 is not
  meant to be merged.
- **Navigation gallery** (PRs #26-#31): references from the owner's screenshots and 7 live sites, a dark glass style,
  six variants (3 headers, 3 side navs) built by designer-gemini, critic PASS in 2 rounds (7 findings, then 0). Owner
  picks: H1 and S1 first, H2/H3/S2/S3 stay in the pool.

## Operational issues

- Orca stopped when the app quit, four times; each time the ops terminal was recreated. Its handle is now kept outside
  the session scratchpad.
- The session scratchpad was wiped twice and took briefs and screenshots with it; durable files moved out of it.
- `orca bot create --offer` works only from a bot's chat, so the owner created bots in the UI.
- Threads videos refuse automated access (HTTP 429); motion came from live sites instead.

## Open

1. design-lint checks for the approved rules (each rule's `Check:` line).
2. Owner verdict on the landing (criterion 6).
3. Owner verdict on the blind A/B, then reveal and close #25 and its branch.
4. Next product step, not yet decided: navigation (H1/S1) on the carshare landing.
