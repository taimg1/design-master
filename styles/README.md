# styles

Style proposals built from measured `library/` references: `styles/<product>/<style-id>/` with `tokens.json`
(valid against `tokens/schema.json`), `README.md` (direction, references used, how each value was derived, Ukrainian
glyph check), `preview/index.html` (real first screen marked with `data-section`, only these tokens, zero design-lint
errors) and `preview.png` / `preview-mobile.png`.

`check-ua-glyphs.py` verifies that a font file maps Є є І і Ї ї Ґ ґ (no dependencies).

| Product | Proposals |
|---|---|
| carshare | [etalon-light](carshare/etalon-light/), [etalon-dark](carshare/etalon-dark/) (from the owner's etalons, 2026-12-16); earlier: [warm-editorial](carshare/warm-editorial/), [precision-utility](carshare/precision-utility/), [urban-mobility](carshare/urban-mobility/) |
| nav-gallery | [glass-dark](nav-gallery/glass-dark/) (one set for the navigation gallery, from the Sylva and Hovira etalons, 2026-12-17) |
