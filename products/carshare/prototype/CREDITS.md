# Credits

Everything below is stored in this folder; the build needs no network.

## Photos (Unsplash License — free use, no permission needed: https://unsplash.com/license)

Each photo page was checked on 2026-12-15 and reads "Free to use under the Unsplash License" (none is Unsplash+). Downloaded from images.unsplash.com, resized and re-encoded as WebP; cards cropped to 4:3.

| File | Shows | Photographer | Source |
|---|---|---|---|
| `src/assets/photos/hero-lviv-polo.webp`, `hero-lviv-polo-band.webp` (phone crop) | red Volkswagen Polo on an autumn street in Lviv | Mykyta Kravčenko | https://unsplash.com/photos/a-red-car-parked-on-the-side-of-a-street-Xf1WMOtrtzA |
| `src/assets/photos/car-octavia.webp` | Škoda Octavia with BC (Lviv) plates, evening street in Lviv | Pavlo | https://unsplash.com/photos/gray-sedan-on-street-during-nighttime-TBN8xrBOgs4 |
| `src/assets/photos/car-golf-variant.webp` | red Volkswagen Golf Variant, BC plates, Kalush billboard behind | Liubomyr Vovchak | https://unsplash.com/photos/a-red-car-on-a-road-yTgUWBNBWMI |
| `src/assets/photos/car-audi-a3.webp` | white Audi A3 Sportback, AT (Ivano-Frankivsk) plates | Liubomyr Vovchak | https://unsplash.com/photos/a-car-parked-on-a-street-iyi0_iUxMJM |
| `src/assets/photos/car-passat-variant.webp` | silver Volkswagen Passat Variant | Liubomyr Vovchak | https://unsplash.com/photos/a-silver-car-on-a-street-sBZt-80ePzc |
| `src/assets/photos/car-touareg.webp` | Volkswagen Touareg at a city crossroads | Liubomyr Vovchak | https://unsplash.com/photos/a-car-parked-on-the-side-of-a-road-CTj-u-SwGs0 |
| `src/assets/photos/car-bmw-3.webp` | BMW 3 Series sedan by an old townhouse | Dmytro Nazarko | https://unsplash.com/photos/a-car-parked-on-the-side-of-a-street-zZW6y63Vcug |

The car listings (owners, cities, prices, ratings) are demo data; the cities on the cards are not claims about where
each photo was taken.

## Fonts (SIL Open Font License 1.1, licence texts in `src/assets/fonts/`)

| File | Family | Source |
|---|---|---|
| `literata-{cyrillic,latin}-opsz-normal.woff2` | Literata (opsz + wght axes) | `@fontsource-variable/literata` 5.3.1, from google/fonts |
| `jetbrains-mono-{cyrillic,latin}-wght-normal.woff2` | JetBrains Mono | `@fontsource-variable/jetbrains-mono` 5.3.1 |
| `fixel-variable.woff2` | Fixel (variable) | MacPaw/Fixel `fonts/variable/FixelVariable.ttf` at 514fd02 (2026-09-21), subset to Latin + Cyrillic and converted to WOFF2 with fontTools |

Ukrainian glyphs (Є є І і Ї ї Ґ ґ) checked in each Cyrillic file with fontTools: all 8 present.

## Icons
lucide-react (ISC licence), stroke 1.5 as in `tokens.json`.
