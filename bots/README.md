# bots

One folder per Orca bot. The repo is the source of truth; `scripts/link-bots.sh` links each file into the bot's
home `~/.orca/bots/<name>/` (Orca owns `AGENTS.md`, `CLAUDE.md` and `bot.json` there and rewrites them).

| File | Linked to | What |
|---|---|---|
| `<name>/SOUL.md` | `~/.orca/bots/<name>/SOUL.md` | Who the bot is; its first paragraph is what `orca bot list` shows |
| `<name>/.claude/settings.json` | `~/.orca/bots/<name>/.claude/settings.json` | Deny list for the role. Verified on the spike: deny rules hold even in Full access |
| `skills/dm-*` (repo root) | `~/.orca/bots/<name>/skills/` per role | Role skills, visible to Claude (`.claude/skills`) and Antigravity (`.agents/skills`) in the bot folder |

| Bot | Agent / model | Skills |
|---|---|---|
| librarian | Claude Code, Opus | dm-library-collect, dm-style-proposal, dm-rule-batch |
| designer | Claude Code, Opus | dm-design-block |
| implementer | Claude Code, Sonnet | dm-port-prototype |
| critic | Antigravity `gemini-4-neon-xhigh` (or Claude Code calling `agy`) | dm-critic-review |

Deny lists (all bots): personal memory MCPs (design knowledge lives in this repo), deploy tools and servers, merging
PRs, pushing to `main`, history rewrites, creating bots, secrets. The critic additionally cannot edit, commit or push.

Bots are created by the owner in Orca (Bots → + → New bot). Models are set with
`orca bot set --bot <name> --model <id> --effort <level>`.
