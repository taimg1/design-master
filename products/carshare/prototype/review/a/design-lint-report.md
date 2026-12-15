## design-lint: ✅ no errors, 18 warning(s)

Target `../../products/carshare/prototype/dist` · tokens `../../products/carshare/tokens.json` · catalog `../../catalog/sections.json`

### desktop (1280×800)

| # | section | errors | warnings |
|---|---|---|---|
| 1 | `nav` | · | 7 |
| 2 | `hero` | · | 10 |
| 3 | `catalog-grid` | · | · |

**1. `nav`** · screenshot `desktop/01-nav.png`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because element contains an image node` — `.font-heading`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because element contains an image node` — `a[href$="#how"]`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because element contains an image node` — `.active\:opacity-80.aria-\[current\=true\]\:underline[href$="#cars"]`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because element contains an image node` — `a[href$="#owners"]`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because element contains an image node` — `a[href$="#faq"]`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because element contains an image node` — `.desktop\:inline`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because element contains an image node` — `.active\:text-text`

**2. `hero`** · screenshot `desktop/02-hero.png`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because it is overlapped by another element` — `h1`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because it is overlapped by another element` — `.tablet\:text-lg`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because element contains an image node` — `.top-4`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because element contains an image node` — `.bg-transparent`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because element contains an image node` — `.items-start > .gap-4`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because element contains an image node` — `.items-start > .text-text.text-base`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because it is overlapped by another element` — `.bg-accent`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because it is overlapped by another element` — `.tablet\:flex-wrap > .gap-8.items-center:nth-child(1)`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because it is overlapped by another element` — `.gap-8.items-center:nth-child(2)`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because it is overlapped by another element` — `.tablet\:flex-wrap > .gap-8.items-center:nth-child(3)`

### mobile (390×844)

| # | section | errors | warnings |
|---|---|---|---|
| 1 | `nav` | · | 1 |
| 2 | `hero` | · | · |
| 3 | `catalog-grid` | · | · |

**1. `nav`** · screenshot `mobile/01-nav.png`
- ⚠️ **contrast-needs-review** `Element's background color could not be determined because element contains an image node` — `.font-heading`
