# Credits

Everything below is stored in this folder; the build needs no network.

## Photos (Unsplash License — free use, no permission needed: https://unsplash.com/license)

Each photo page was checked on 2026-12-15 and reads "Free to use under the Unsplash License" (none is Unsplash+). Downloaded from images.unsplash.com, resized and re-encoded as WebP; cards and city tiles cropped to 4:3. The city photos show the city named on their Unsplash page.

| File | Shows | Photographer | Source |
|---|---|---|---|
| `src/assets/photos/hero-lviv-polo.webp`, `hero-lviv-polo-portrait.webp` (portrait crop 0.62 for phones, from `styles/carshare/etalon-light`) | red Volkswagen Polo on an autumn street in Lviv | Mykyta Kravčenko | https://unsplash.com/photos/a-red-car-parked-on-the-side-of-a-street-Xf1WMOtrtzA |
| `src/assets/photos/car-octavia.webp` | Škoda Octavia with BC (Lviv) plates, evening street in Lviv | Pavlo | https://unsplash.com/photos/gray-sedan-on-street-during-nighttime-TBN8xrBOgs4 |
| `src/assets/photos/car-golf-variant.webp` | red Volkswagen Golf Variant, BC plates, Kalush billboard behind | Liubomyr Vovchak | https://unsplash.com/photos/a-red-car-on-a-road-yTgUWBNBWMI |
| `src/assets/photos/car-audi-a3.webp` | white Audi A3 Sportback, AT (Ivano-Frankivsk) plates | Liubomyr Vovchak | https://unsplash.com/photos/a-car-parked-on-a-street-iyi0_iUxMJM |
| `src/assets/photos/car-passat-variant.webp` | silver Volkswagen Passat Variant | Liubomyr Vovchak | https://unsplash.com/photos/a-silver-car-on-a-street-sBZt-80ePzc |
| `src/assets/photos/car-touareg.webp` | Volkswagen Touareg at a city crossroads | Liubomyr Vovchak | https://unsplash.com/photos/a-car-parked-on-the-side-of-a-road-CTj-u-SwGs0 |
| `src/assets/photos/car-bmw-3.webp` | BMW 3 Series sedan by an old townhouse | Dmytro Nazarko | https://unsplash.com/photos/a-car-parked-on-the-side-of-a-street-zZW6y63Vcug |
| `src/assets/photos/road-carpathians.webp` | road through a misty conifer forest (tagged Carpathian Mountains, Ukraine; no location stated) | Roman | https://unsplash.com/photos/a-road-with-trees-on-the-side-4DRNH4HAH8E |
| `src/assets/photos/city-lviv.webp` | old-town street in Lviv | Nastia Petruk | https://unsplash.com/photos/a-car-drives-down-a-cobblestone-street-lined-with-buildings-wLyFiEti95s |
| `src/assets/photos/city-ivano-frankivsk.webp` | rooftops of Ivano-Frankivsk | Eugenia Pan'kiv | https://unsplash.com/photos/a-view-of-a-city-from-a-high-point-of-view-mjbpd0s3zoE |
| `src/assets/photos/city-ternopil.webp` | embankment of the Ternopil pond | Yevhen Stienin | https://unsplash.com/photos/a-body-of-water-next-to-a-city-street-ekzYvvARkeY |
| `src/assets/photos/city-uzhhorod.webp` | cobbled crossroads in Uzhhorod | Yulii Shtel | https://unsplash.com/photos/a-large-building-sitting-on-the-side-of-a-road-o-W2eTwmZ3k |
| `src/assets/photos/city-lutsk.webp` | Lubart's Castle, Lutsk | Eugenia Pan'kiv | https://unsplash.com/photos/a-castle-like-building-with-a-walkway-leading-to-it-V5LTUjxE5Ho |
| `src/assets/photos/city-rivne.webp` | corner townhouse in Rivne | Eugenia Pan'kiv | https://unsplash.com/photos/colorful-corner-building-with-ornate-balconies-aBryk5USMV8 |
| `src/assets/photos/city-chernivtsi.webp` | corner building with a clock in Chernivtsi | Anastasiia Kot | https://unsplash.com/photos/a-large-building-with-a-clock-on-the-top-of-it-cXEz-63saJI |

The car listings (owners, cities, prices, ratings) are demo data; the cities on the cards are not claims about where
each photo was taken.

## Fonts (SIL Open Font License 1.1, licence texts in `src/assets/fonts/`)

| File | Family | Source |
|---|---|---|
| `onest-{cyrillic,latin,latin-ext}-wght-normal.woff2` | Onest (variable) | `@fontsource-variable/onest` 5.3.2, from google/fonts |
| `geist-mono-{cyrillic,latin}-wght-normal.woff2` | Geist Mono (variable) | `@fontsource-variable/geist-mono` 5.3.1, from google/fonts |

Ukrainian glyphs (Є є І і Ї ї Ґ ґ) are in the Cyrillic subsets (U+0400-045F, U+0490-0491); the families were checked in
`styles/carshare/etalon-light/README.md`. Latin Extended is loaded for Onest so «Škoda» renders in Onest.

## Icons
lucide-react (ISC licence), stroke 1.5 as in `tokens.json`.
