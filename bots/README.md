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

## Critic on Antigravity

Antigravity does not read `.claude/settings.json`, and it does not load `hooks.json` from the bot folder. The critic's
limits are enforced by `bots/critic/agy-guard.py`, registered once in `~/.gemini/config/hooks.json`:

```json
"design-critic-guard": {
  "PreToolUse": [{ "matcher": "*", "hooks": [{ "type": "command",
    "command": "/usr/bin/python3 -I /Users/<you>/.orca/bots/critic/agy-guard.py", "timeout": 10 }] }]
}
```

It acts only when the session's cwd is `~/.orca/bots/critic` and prints only denies; otherwise it prints nothing, which
keeps agy's own permission flow (an `ask` answer would make headless agy refuse every tool). It denies edits outside `/tmp` and Orca's chat scratch, merging/closing PRs, approving or requesting changes,
`gh api`, commits and pushes, bot and automation changes, servers, secrets and personal memory servers. Decisions are
logged to `~/.orca/bots/critic/memory/guard.log`. If the script fails, agy lets the call through (fail open).

## Bot-specific MCP servers

Added with `orca bot tools add <url> --name <name> --bot <bot>` and signed in by the owner (`orca bot tools connect`).

| Bot | Server | URL | Account | What it gives |
|---|---|---|---|---|
| librarian | `curated` | https://curated.design/api/mcp/ | free (owner) | `search_sections`, `search_sites`, `get_section`, `get_site`, `get_design_system`, `list_facets`, `plan_page`; free sections open, 2 free unlocks for locked ones, Pro ($9/mo) opens all |
| librarian | `shryftoriz` | https://shryftoriz.online/api/mcp | free (owner) | nothing on a free account: font search needs Premium. Fonts are verified per glyph instead (see `dm-style-proposal`) |

Checked 2026-12-15 by a live call from the librarian: curated search works (results skew to SaaS; few mobility hits),
shryftoriz answers only with its Premium notice.
