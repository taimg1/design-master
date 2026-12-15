# design-lint

Model-free measurement of a rendered page, block by block (`[data-section]`). It answers "does this page use only
the product's tokens?" with numbers, so the Critic spends judgement only on what cannot be measured.

## Checks

| Check | Error when |
|---|---|
| `off-token` | a text color, background, border color, font size, font family, font weight, padding/margin/gap or radius is not in `tokens.json` (keys absent from the tokens are not checked) |
| `font-not-rendered` | a declared font family is not actually drawn — the browser falls back to another font |
| `gradient` | a background gradient is used and `tokens.gradient` does not allow it |
| `contrast` | text fails WCAG AA (axe-core `color-contrast`); attributed to its block |
| `contrast-needs-review` | warning: contrast could not be computed (text over a gradient or an image) |
| `unmarked` | visible content outside any `[data-section]` |
| `no-sections` | the page has no `[data-section]` at all |
| `unknown-type` | a `data-section` type is not in the catalog (only with `--catalog`) |

Both viewports are checked by default: desktop 1280×800 and mobile 390×844. Colors in any CSS syntax (hex, rgb,
`oklch()`, `color()`) are compared after normalising them to `#rrggbb`.

## Usage

```bash
npm ci
npx playwright install chromium
node src/cli.mjs <url | file.html | dir> --tokens <tokens.json> [--catalog catalog/sections.json] [--out out/] [--viewports desktop,mobile] [--json]
```

Exit code: `0` no errors, `1` errors found, `2` usage or runtime failure. `--out` writes `report.json`, `report.md`,
a full-page screenshot and one screenshot per block for each viewport. `PW_EXE=<path>` uses an existing Chromium
binary instead of Playwright's own.

`npm test` proves the checks: `fixtures/clean` must pass and `fixtures/slop` must trip every check.

## Tokens format (minimal)

```json
{
  "color": { "ink": "#0f172a", "accent": "oklch(0.5 0.1 190)" },
  "fontFamily": ["Manrope"],
  "fontSize": [14, 16, 18, 24, 32, 48],
  "fontWeight": [400, 600, 700],
  "space": [4, 8, 12, 16, 24, 32, 48, 64, 96],
  "radius": [8, 12, "full"],
  "shadow": ["0 1px 2px 0 rgba(15, 23, 42, 0.06)"],
  "gradient": []
}
```

Values may be arrays or name→value maps. `0` spacing and radius are always allowed; `"full"` (or any value ≥ 999)
means a fully rounded corner. The full token schema is defined in `tokens/` (slice 2).

## CI

`.github/workflows/design-lint.yml` runs the self-test and `scripts/lint-products.mjs` on every pull request. A product
is linted when it has `products/<name>/tokens.json` and `products/<name>/prototype/` (a static site, or an app whose
`npm run build` writes `dist/`); `products/<name>/pages.json` lists extra pages. Reports go to the job summary and the
`design-lint-report` artifact.

## Known limits

- Contrast over gradients and images is only flagged for review, not measured.
- Line height, letter spacing, shadows without a `shadow` token, and motion are not checked yet.
- Pseudo-elements (`::before`, `::after`) and SVG fills are not measured.

## Measuring references (`src/measure.mjs`)

For the library: marks blocks of any page by CSS selector (or `--auto`) and records the values each block uses, with
frequencies and screenshots.

```bash
node src/measure.mjs <url> --section "hero=header .hero" --section "pricing=#pricing" --out <dir> [--auto] [--viewports desktop,mobile]
```

Writes `measurements.json`, `measurements.md` and one screenshot per block.
`--section type=heading:<text>` marks the block holding the first heading with that text (robust to hashed class
names); `--probe` lists the page's large blocks and headings to choose from. Before measuring it accepts or removes
consent banners, unlocks page scroll, scrolls through once so lazy content loads, bypasses the page's CSP, clears the
site's own `data-section` attributes, and hides fixed or sticky overlays that are not part of the block being shot.
