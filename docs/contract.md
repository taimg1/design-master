# Contract

Confirmed by the owner on 2026-12-14. Changes to this contract need the owner's explicit approval.

## Goal

Design made by agents must not end as generic AI output, and rework must follow a structure instead of happening ad hoc.

## Problems in scope

1. Taste: palette, type, spacing and radii fall back to the defaults the models learned from average sites.
2. Review treats the page as one picture instead of blocks with their own criteria.
3. No tokens as the source of truth for style.
4. No measurable acceptance criteria.
5. Manual fixes never flow back into rules.
6. The generator judges its own work.
7. Regressions while one block is reworked.
8. Forgotten states: hover, focus, empty, loading, error, mobile.

Out of scope for now: copy quality.

## Decisions

- **Anatomy.** Four layers checked bottom-up: tokens, components, sections, page. A closed catalog of ~20-30 section
  types, extended deliberately. Mandatory `data-section` / `data-component` markers; the same anatomy indexes the
  reference library and the review rubrics.
- **Taste source.** A reference library from strong real products, filed by section type, each reference with a
  screenshot and measured values. Per product the Librarian proposes 2-3 styles; the owner picks one; the pick becomes
  the product's tokens and bots may not deviate from them.
- **Medium.** Code first (React, Tailwind v4, shadcn) rendered in a browser; all review and measurement on rendered
  code. Figma only on request, as an export.
- **Roles.** Librarian (Claude Opus), Designer (Claude Opus), Implementer (Claude Sonnet, on trial), Critic
  (Antigravity `gemini-4-neon-xhigh`). No coordinator bot; the owner dispatches.
- **Boundary Designer / Implementer.** The Designer builds a working prototype in this repo without real data, API or
  routing; the Implementer ports it into the product repo and never changes the look; the Critic compares the product
  page with the prototype.
- **Knowledge.** Design knowledge and product state live in this repo. Bot MEMORY.md holds working habits only.
  Cross-session decisions and lessons go to the owner's shared memory, not here.
- **Rules loop.** The Librarian derives rules from the diff between bot output and the accepted version. Rules stay
  proposals with before/after screenshots until the owner approves them in a batch (weekly or every 5-10). A recurring
  rule is marked stronger. Measurable rules become checks.
- **Handoff.** One task = one pull request: prototype, model-free CI checks, Critic review per `data-section`, owner
  merge. Bots wake and hand over through Orca with the PR link; a chat-only decision is not taken.
- **Git.** Bots commit and push only to their own task branches without per-commit review. `main` here receives only
  owner merges; in product repos merging into `dev` needs the owner's yes; never `main` or production. No force-push,
  `reset --hard`, `branch -D` or hook bypass.
- **Permissions.** Each bot's folder carries `.claude/settings.json` denying what its role does not need. All bots are
  denied mail, drive, job boards, calendar, deploy tools and production servers.

## Pilot

A realistic demo landing for peer-to-peer car sharing in western Ukraine: Ukrainian language, real cities (Lviv,
Ivano-Frankivsk, Ternopil, Uzhhorod, Lutsk, Rivne, Chernivtsi), plausible UAH prices and car models.
Stage 1: Librarian, Designer and Critic in this repo. Stage 2: the Implementer ports the approved landing into a
separate demo repo. Real products are not touched.

## Done when

1. Four bots exist in Orca with SOUL.md and the agreed models; per-bot restrictions verified.
2. This repo holds the section catalog with rubrics, the token schema, and at least 3 measured references for every
   section type the landing needs.
3. Model-free PR checks run: token adherence (colors, type, spacing, radii), WCAG AA contrast, markers present.
4. The landing (~9 blocks) went the full loop: style picked from 2-3, every block reviewed by the Critic and merged by
   the owner, ported by the Implementer, and the Critic confirmed the look matches the prototype.
5. At least one rule batch was reviewed by the owner.
6. **Main criterion:** the owner looks at the landing and says it is not generic AI output, without manual rework.

The four-role trial fails, and the system falls back to three roles (the Designer also ports), if after two rework
rounds the ported page still differs from the approved prototype in more than two blocks, or the owner had to step in
between Designer and Implementer more than twice.

Out of scope: copy quality, Figma in the main flow, a coordinator bot, Slack/Linear triggers, real products, backend and
real data for the demo, mobile apps.
