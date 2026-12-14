# skills

Role skills of the system. `scripts/link-bots.sh` links each into its bot's own skill folder
(`~/.orca/bots/<name>/skills/`), which Orca exposes to Claude (`.claude/skills`) and Antigravity (`.agents/skills`).
They are scoped per bot instead of installed globally, so other sessions and bots do not see them.

| Skill | Bot | What |
|---|---|---|
| `dm-library-collect` | librarian | Pick, measure and file references by section type |
| `dm-style-proposal` | librarian | 2-3 distinct styles as tokens.json + preview from measured references |
| `dm-rule-batch` | librarian | Rule proposals from what was corrected, batched for the owner |
| `dm-design-block` | designer | Build blocks as a token-only prototype with markers and states; lint before review |
| `dm-critic-review` | critic | Bottom-up, evidence-based review per block; verdict on the PR |
| `dm-port-prototype` | implementer | Port an approved prototype into a product repo without changing the look |
