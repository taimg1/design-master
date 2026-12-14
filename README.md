# design-master

A system of skills, references, checks and memory for design bots running on [Orca](https://orca.dev) Bots.
Its job: design made by agents must not end as generic AI output that is then reworked by hand without structure.

## How it works

Four bots share one anatomy and one source of truth — this repository.

| Bot | Engine | Role |
|---|---|---|
| Librarian | Claude Opus | Collects references from strong products, measures them, files them by section type; proposes 2-3 styles per product; turns accepted fixes into rule proposals |
| Designer | Claude Opus | Builds a working code prototype in this repo: tokens only, section markers, all states; no real data, API or routing |
| Implementer | Claude Sonnet | Ports an approved prototype into the product repo; a translator — it never changes the look |
| Critic | Antigravity `gemini-4-neon-xhigh` | Checks bottom-up, measurable first, block by block with evidence; reports only, never fixes |

Anatomy, checked bottom-up (a higher layer is not judged while a lower one fails):

1. **Tokens** — colors, type scale, spacing scale, radii, shadows, motion. Measured without a model.
2. **Components** — button, input, card, table… States and sizes.
3. **Sections** — a closed catalog of section types (`catalog/`), each with its own rubric.
4. **Page** — hierarchy, rhythm, flow, responsiveness. Judged with evidence.

Every block in a prototype carries `data-section="<type>"` and every component `data-component="<type>"`, so review
splits the page deterministically. A page without markers does not pass review.

## Workflow

- One design task = one pull request. CI runs the model-free checks (`tools/design-lint`); the Critic reviews per
  `data-section`; the owner approves by merging.
- Bots wake each other and hand over through Orca (`orca orchestration send --to bot:<name>`); every message carries
  the PR link. A decision that exists only in a chat is not taken.
- Rules learned from fixes stay in `rules/proposed/` with before/after screenshots until the owner approves a batch.

## Layout

| Path | What lives there |
|---|---|
| `docs/contract.md` | The agreed contract: scope, decisions, done criteria |
| `catalog/` | Section and component types with their rubrics |
| `tokens/` | Token schema |
| `library/` | References: screenshot + measured values, filed by section type |
| `styles/` | Style proposals built from the library |
| `rules/proposed/`, `rules/approved/` | Anti-pattern rules; only approved ones are enforced |
| `skills/` | Skills of the system (symlinked into `~/.agents/skills`) |
| `bots/<name>/` | Each bot's SOUL.md and `.claude/settings.json` (linked into `~/.orca/bots/<name>/`) |
| `tools/design-lint/` | Model-free measurement of a rendered page |
| `products/<name>/` | Per-product state: chosen style, tokens, approved blocks, prototypes |

See [AGENTS.md](AGENTS.md) for the rules every agent follows in this repository.
