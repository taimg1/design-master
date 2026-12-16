# carshare prototype

Working prototype of the carshare landing (`../brief.md`), built block by block with only the tokens of
`../tokens.json` (style: `styles/carshare/etalon-light`).

```bash
npm ci
npm run tokens   # regenerate src/tokens.css from ../tokens.json (never edit it by hand)
npm run dev
npm run build    # dist/, base './'
```

- One file per block in `src/sections/`, root `data-section="<type>"`; components carry `data-component`.
- `src/theme-reset.css` also resets Tailwind's default breakpoints and container sizes, so only `mobile:` (390), `tablet:` (768),
  `desktop:` (1280), `max-w-page` and `max-w-text` from the tokens exist.
- The prototype's "today" is fixed at 15 December 2026 (`src/lib/format.ts`) so screenshots are reproducible.
- Demo rule: a search for Рівне returns the empty state (all cars booked).
- Photos and self-hosted fonts (Onest, Geist Mono) are stored locally; sources in `CREDITS.md`.
- `states.html` (`src/StatesPage.tsx`) shows every interactive component in each state side by side. Pseudo-states
  are forced with `data-force="hover|focus-visible|active"`: `src/force-states.css` redefines Tailwind's `hover:`,
  `focus-visible:` and `active:` variants to also match that attribute. Both pages are listed in `../pages.json`.
