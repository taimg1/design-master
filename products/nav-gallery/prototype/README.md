# nav-gallery prototype

Working dark-glass navigation gallery for regular websites (not dashboards), built exclusively with the approved
tokens of `../tokens.json` (`styles/nav-gallery/glass-dark`, PR #29).

```bash
npm ci
npm run tokens   # regenerate src/tokens.css from ../tokens.json (never edit it by hand)
npm run dev
npm run build    # dist/, base './'
```

## Pages (`../pages.json`)

- `index.html` — Gallery index listing all six variants with live interactive thumbnails and links.
- `h1.html` — **H1**: Floating glass bar that compacts on scroll (72 px → 56 px, 1200 → 880 px, radius 24 → 16 px).
- `h2.html` — **H2**: Header with a detached glass mega menu panel and blurred page curtain.
- `h3.html` — **H3**: Centred compact floating pill with a detached lime primary CTA capsule.
- `s1.html` — **S1**: Icon rail (64 px) that expands to a floating glass panel (264 px) with reflowing content.
- `s2.html` — **S2**: Full sectioned side panel with collapsible accordion groups and quick filter search.
- `s3.html` — **S3**: Mobile off-canvas drawer (48 px rows, scrim, focus trap, Escape to close).
- `states.html` — All interactive components (`nav-link`, `button`, `search-bar`, `accordion`, `menu`) in every state
  forced via `data-force` attributes (`src/force-states.css`).

## Glass contrast discipline

- `surface-glass` (`58%` dark, `blur 32`, `saturate 1.5`) is used only over the backdrop.
- `surface-glass-strong` (`82%` dark, `blur 20`, `saturate 1.5`) is used for anything over page content (headers, mega
  menus, collapsed rail tooltips, mobile drawers).
- `text-muted` is used only on glass or dark solid surfaces, never directly over the bare backdrop.
