---
name: dm-library-collect
description: Collect and measure design references for the design-master library, filed by section type. Use when the librarian is asked to gather references for a product, a section type or a style direction.
---

# Collect references

A reference is worth keeping only if it teaches a concrete, measurable decision. Ten mediocre references are worse
than three strong ones: the Designer copies the average of what it sees.

## Pick sources
- Products with a deliberate visual system: established product companies, design-led startups, strong regional
  services. Prefer real product and marketing pages over showcase galleries.
- Reject: template marketplaces, AI-generated landing pages, sites built on an unmodified UI kit, pages with
  gradient-blob heroes, pages you cannot load or measure.
- For a product brief, cover each section type the page needs (see `catalog/sections.json`), at least 3 references
  per type, from at least 2 different visual directions overall.
- Use `/last30days` when you need what is current in a niche; verify every candidate by opening it.

## Measure
For each reference page, mark the blocks you take and measure them:

```bash
cd tools/design-lint && npm ci
node src/measure.mjs <url> --section "hero=<css selector>" --section "pricing=<css selector>" \
  --out ../../library/_incoming/<slug>
```

`--auto` marks large top-level blocks when selectors are hard; rename them to catalog types afterwards.
Check the screenshots: a block that did not render or is covered by a cookie banner is re-measured or dropped.

## File
One folder per reference and section type: `library/<section-type>/<product>-<slug>/` with
- `desktop.png`, `mobile.png` — the block screenshots;
- `measurements.json` — the block's entry from the measure output (values and frequencies);
- `reference.md`:

```markdown
# <Product> — <section type>
Source: <url> (measured <date>)
Direction: <one of the style directions, e.g. "calm editorial", "dense utilitarian">
Why it is strong: <2-4 concrete points tied to measured values or visible structure>
Take: <what the Designer should reuse: proportions, hierarchy, spacing rhythm, a pattern>
Do not take: <brand-specific things: their colors, logo, illustrations, copy>
Key values: palette <hexes>, type <sizes/weights/family>, spacing <dominant steps>, radius <values>
```

Delete `library/_incoming/` before committing. Open a pull request into `dev` with a table of references added per
section type, and hand it to the owner (status) — references need no critic review.
