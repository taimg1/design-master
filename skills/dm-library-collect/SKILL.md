---
name: dm-library-collect
description: Collect and measure current (2024-2026) design references for the design-master library, filed by section type, through freshness, anti-dated and anti-slop gates. Use when the librarian is asked to gather references for a product, a section type or a style direction.
---

# Collect references

A reference is worth keeping only if it teaches a concrete, measurable decision that reads as current. Ten mediocre
references are worse than three strong ones: the Designer copies the average of what it sees. Big product sites of
2018-2020 (bank and ride-hailing landing pages, cutout-car rental banners) are not slop, but they make the result look
dated; that is a failure too.

Background and the vetted lists of sites, galleries, libraries and fonts: `research/2026-12-design-directions.md`
(sections 1, 2, 7, 8). Read it before the first collection for a product.

## Pick sources (in this order)
1. **Curated galleries that an agent can browse** (open them live; never trust a gallery thumbnail):
   Seesaw, Minimal Gallery, Unsection (section-first), Navbar Gallery and Footer Design (section benchmarks),
   The Component Gallery (component anatomy), Siteinspire (needs a real browser). If a design-reference MCP server
   (Curated, SaaSFrame, Mobbin, Shryftoriz for Ukrainian type) is among your tools, use it first.
2. **A watchlist of real products** launched or redesigned in 2024-2026, starting with section 7 of the research
   (Kindred, PaulCamper, Virtuo, Yescapa, Wander, Ramp, Stripe, Cowboy, Lynk & Co, Slate Auto, N26, FINN, Rove, ...).
   Prefer products close to the brief (marketplaces, rental, mobility, consumer fintech) but take the best block
   wherever it is.
3. `/last30days` for what is new in a niche; verify every candidate by opening it.

Avoid: Awwwards/FWA experiments, Dribbble/Behance shots, AI-template galleries and component-library demo pages
(Aceternity, Magic UI, uncurated 21st.dev), Latin-only font directories (Fontshare has no Cyrillic). Legacy rental
incumbents (and local ones such as Getmancar) are functional checklists — which objections and fields exist — never
visual references.

## Gates (a reference must pass all)
- **Fresh:** launched or redesigned 2024-2026, page live (HTTP 200) when measured. Record `captured_at` and your
  estimate of the redesign year.
- **Not dated** (reject on 2 or more): saturated solid-colour hero with a white-studio car cutout; flat vector people;
  a row of three outline clip-art icons; heavy diffuse card shadows on pure white; loud brand-coloured comparison table.
- **Not slop** (reject on 2 or more): indigo/purple hero gradient; dark zinc glow cards; uniform 3x2 icon-in-square
  bento; a sparkle badge above a centred H1; fake dashboard mockup; scroll-jacking.
- **Section-specific:** you can say in one sentence what this block does better than the usual version of it.

## Measure
For each reference page, mark the blocks you take and measure them on both viewports:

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
Source: <url> (captured <date>, redesign ~<year>)
Direction: <one of the directions in research section 7/8, e.g. "warm editorial", "precision utility">
Why it is strong: <2-4 concrete points tied to measured values or visible structure>
Take: <what the Designer should reuse: proportions, hierarchy, spacing rhythm, a pattern>
Do not take: <brand-specific things: their colors, logo, illustrations, copy>
Key values: palette <hexes/oklch>, type <sizes/weights/family>, spacing <dominant steps>, radius <values>
Gates: fresh yes · dated triggers <n> · slop triggers <n>
```

Delete `library/_incoming/` before committing. Open a pull request into `dev` with a table of references per section
type and direction, and hand it over (status) — references need no critic review.
