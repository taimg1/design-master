# nav-gallery

Navigation gallery for regular websites (not dashboards), built in the owner-approved `glass-dark` style
(`styles/nav-gallery/glass-dark`, PR #29, approved 2026-12-17).

- `tokens.json` — approved token set derived from `styles/nav-gallery/glass-dark/tokens.json`.
- `pages.json` — all gallery pages checked by `tools/design-lint`.
- `prototype/` — Vite + React 19 + Tailwind v4 interactive gallery with six navigation variants (`H1`–`H3`, `S1`–`S3`),
  an index page with live thumbnails, and a full component states matrix (`states.html`).

## Owner picks (2026-12-17)

| Priority | Variant | What it is |
|---|---|---|
| First choice | H1 | Floating glass header that compacts from 72 px to 56 px on scroll, with search |
| First choice | S1 | Icon rail (64 px) that expands to a 264 px panel, with groups, counters and rail tooltips |
| Pool | H2 | Header with a separate glass mega menu panel over a blurred page |
| Pool | H3 | Centred compact pill with the primary action in its own capsule |
| Pool | S2 | Side panel with collapsible sections and a quick filter, for help pages and large catalogs |
| Pool | S3 | Mobile glass drawer (also the mobile form of S1) |

The owner's words: the first choices have priority, the others stay in the pool and are not dropped. When a product
needs navigation, start from H1 and S1; take a pool variant when the product's structure calls for it (a mega menu
for a deep catalog, a sectioned panel for docs). Every variant is built only from catalog components (`logo`,
`nav-link`, `button`, `link`, `search-bar`, `menu`, `accordion`, `badge`, `avatar`, `icon`, `card`) inside the `nav`
and `side-nav` section types, so a product reuses them through `catalog/` without new types.
