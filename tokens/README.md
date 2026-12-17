# tokens

`schema.json` defines a product's `tokens.json` (`products/<name>/tokens.json`). Tokens are the L0 layer: a value that
is not here is a defect, and design-lint reports it.

- **Where tokens come from.** The Librarian builds 2-3 style proposals from measured references (`styles/`). The
  owner picks one; it is copied to `products/<name>/tokens.json` with `status: approved` (or `provisional` until the
  owner confirms).
- **Semantic color roles** are required (`bg`, `surface`, `text`, `accent`, `focus`, `danger`…), so the Designer
  never picks a raw color.
- **Scales are short on purpose:** 5-9 font sizes, 2-4 weights, 6-14 spacing steps. A longer scale is a sign of
  values picked by eye.
- **Changing tokens** is its own change. A Critic finding that needs a new value says so; it is not patched inline.

design-lint uses `color`, `fontFamily`, `fontSize`, `fontWeight`, `space`, `radius`, `shadow` and `gradient`. The
other keys (`lineHeight`, `motion`, `breakpoint`, `container`, `icon`) guide the Designer and the Critic.

`blur` (optional): named blur radii in px for `filter` and `backdrop-filter`, used by glass surfaces. `tokens-to-css.mjs`
emits them as `--blur-<name>`, which gives `blur-<name>` and `backdrop-blur-<name>`; any other blur value is outside the tokens.
