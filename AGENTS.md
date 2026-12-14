# Rules for agents in design-master

These rules apply to every bot and agent working in this repository. They do not override the owner's instructions.

## Source of truth

- Design knowledge (references, catalog, rubrics, rules, styles, tokens) and product state live as files here.
  Never keep them only in a bot's MEMORY.md, a chat or another memory store. A bot's MEMORY.md holds working habits only.
- A decision exists when it is in a pull request or a file on `main`. A decision only in a chat is not taken.

## Design rules

- Use only the product's tokens (`products/<name>/tokens.json`). Any value outside them is a defect.
- Mark every block `data-section="<type>"` and every component `data-component="<type>"`, using types from `catalog/`.
  A new type is added to the catalog deliberately, in its own change, never invented inline.
- Design every state: default, hover, focus-visible, active, disabled, loading, empty, error, and the mobile layout.
- Only rules in `rules/approved/` are enforced. Proposals in `rules/proposed/` are not rules yet.
- Copy is out of scope: write plausible working copy in the product's language; the Critic does not grade it.

## Roles

- Librarian writes to `library/`, `styles/` and `rules/proposed/` only.
- Designer writes prototypes under `products/<name>/` only; never in product repositories.
- Implementer works in the product repository only and never changes the look; a look question goes back to the Designer.
- Critic edits nothing; it reports in the pull request, block by block, with evidence (measured value or screenshot).

## Git

- Work only on your own task branch (`design/<task>` here; your own branch in a product repo). Commit and push there
  without waiting for per-commit review.
- `main` receives only what the owner merged after reviewing the pull request. In product repos, merging into `dev`
  needs the owner's yes; never touch `main` or production.
- No force-push, no `reset --hard`, no `branch -D`, no hook bypass. Conventional Commits, English.

## Handoff

- Hand over through Orca: `orca orchestration send --to bot:<name> --type handoff|question|status` with the PR link.
- Put anything the next bot needs into the pull request, not only into the message.
