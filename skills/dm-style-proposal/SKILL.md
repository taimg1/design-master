---
name: dm-style-proposal
description: Build 2-3 distinct style proposals for a product from measured library references, each as a valid tokens.json with a preview page. Use when a product needs its visual style chosen.
---

# Style proposals

The owner is not a designer: he picks between finished options by looking at them. Each proposal must be distinct,
coherent and built from measured references, never invented.

## Build each proposal
Starting points: the three directions in `research/2026-12-design-directions.md` section 8.2 (for carshare: warm
editorial, precision utility, urban mobility). Treat their token values as hypotheses: derive the final ones from your
measured references.

1. Choose a direction and 3-6 references from `library/` that share it. Name them in `source`.
2. Derive tokens from their measured values, not from taste:
   - palette: semantic roles (`tokens/schema.json`); accent chosen for the product's context; check text/background
     pairs reach WCAG AA (4.5:1 body, 3:1 large);
   - colour in OKLCH: tinted neutrals rather than pure black/white, one functional accent;
   - type: one or two families with full Ukrainian Cyrillic — verify that the font file contains Є є І і Ї ї Ґ ґ
     (U+0404 U+0454 U+0406 U+0456 U+0407 U+0457 U+0490 U+0491), not just a "cyrillic" tag; research section 4 lists
     verified families (Fixel, Onest, Geologica, Manrope, Unbounded, Literata, Source Serif 4, ...); a 5-9 step scale
     with line heights; 2-4 weights;
   - spacing: a scale of 6-14 steps from the references' dominant values, snapped to a 4px grid;
   - radii, shadows, motion: what the references actually use, kept short.
3. Write `styles/<product>/<style-id>/tokens.json` (must pass `node tools/design-lint/scripts/check-tokens.mjs .`)
   and `styles/<product>/<style-id>/README.md`: direction in one sentence, references used, what makes it different.
4. Build `styles/<product>/<style-id>/preview/index.html`: a static page with the product's real first screen
   (nav + hero) and one content block, marked with `data-section`, using only these tokens. Run design-lint on it
   until it reports no errors, and save `preview.png`.

## Distinctness
Proposals differ in at least two of: palette temperature and accent, type family, density (spacing scale),
shape (radii). Three versions of the same blue SaaS look is a failure.

## Hand over
Pull request into `dev` with the three previews side by side in the description. Then ask the owner through Orca
(`--type question`) to pick one. The pick is copied to `products/<product>/tokens.json` with `status: approved`.
