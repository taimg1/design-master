# Owner etalons

Kind: owner-etalon · Source: owner pick 2026-12-15. The owner reviewed 22 high-design sites and picked these 11; the
other 11 are rejected and are not in the library. What the owner liked is the scope of each entry: a site picked for one
block contributes only that block. Measured 2026-12-16 with `tools/design-lint/src/measure.mjs` (desktop 1280×800,
mobile 390×844); motion read from the running page (`document.getAnimations()`, computed transitions and the sites'
stylesheets) and from screen recordings, of which only a few frames are kept. No tokens are proposed here.

## The 11 sites

| # | Site | Owner said | Scope | Filed |
|---|---|---|---|---|
| 04 | [On](https://www.on.com/en-us/) | interesting site, looks good, good elements and animations | whole page: components, motion | [nav](nav/on-etalon/) (motion), [hero](hero/on-etalon/), [catalog-grid: categories](catalog-grid/on-categories-etalon/), [catalog-grid: products](catalog-grid/on-products-etalon/), [features](features/on-etalon/), [showcase](showcase/on-etalon/), [footer](footer/on-etalon/) |
| 05 | [Bellroy](https://bellroy.com/) | product card style is good, the rest is not worth attention | product cards only | [catalog-grid](catalog-grid/bellroy-etalon/) |
| 07 | [Rapha](https://www.rapha.cc/) | also an interesting option | whole page | [nav](nav/rapha-etalon/), [hero](hero/rapha-etalon/), [catalog-grid](catalog-grid/rapha-etalon/), [showcase](showcase/rapha-etalon/), [footer](footer/rapha-etalon/) |
| 08 | [Byredo](https://www.byredo.com/) | very nice intro hero animation, keep it in mind | hero entrance animation | [hero](hero/byredo-etalon/) (motion) |
| 09 | [Arc'teryx](https://www.arcteryx.com/) | interesting menu section | navigation / mega menu | [nav](nav/arcteryx-etalon/) (motion) |
| 11 | [Wander](https://www.wander.com/) | looks 10 out of 10, can be one of the benchmarks | whole site, top benchmark | [hero: collage variant](hero/wander-etalon/); classic variant from 2026-12-15, now marked owner-etalon: [nav](nav/wander-home/), [hero](hero/wander-home/), [catalog-grid](catalog-grid/wander-home/), [trust](trust/wander-home/), [footer](footer/wander-home/) |
| 14 | [Rivian](https://rivian.com/) | high marks, make it one of the benchmark variants | whole page, benchmark | [nav](nav/rivian-etalon/), [hero](hero/rivian-etalon/), [showcase](showcase/rivian-etalon/), [features](features/rivian-etalon/), [newsletter](newsletter/rivian-etalon/), [footer](footer/rivian-etalon/) |
| 15 | [Cowboy](https://cowboy.com/) | very interesting site for a benchmark | whole page, benchmark | [hero](hero/cowboy-etalon/), [showcase](showcase/cowboy-etalon/), [logo-cloud](logo-cloud/cowboy-etalon/), [features](features/cowboy-etalon/), [stats](stats/cowboy-etalon/), [locations](locations/cowboy-etalon/), [trust](trust/cowboy-etalon/) |
| 16 | [Polestar](https://www.polestar.com/uk/) | also interesting | whole page | [hero](hero/polestar-etalon/), [catalog-grid](catalog-grid/polestar-etalon/), [cta](cta/polestar-etalon/), [showcase](showcase/polestar-etalon/), [footer](footer/polestar-etalon/) |
| 19 | [Raycast](https://www.raycast.com/) | also interesting | whole page | [nav](nav/raycast-etalon/), [hero](hero/raycast-etalon/), [showcase](showcase/raycast-etalon/), [features](features/raycast-etalon/), [testimonials](testimonials/raycast-etalon/) |
| 20 | [Mercury](https://mercury.com/) | interesting site for a benchmark | whole page, benchmark | [nav](nav/mercury-etalon/), [hero](hero/mercury-etalon/), [features](features/mercury-etalon/), [logo-cloud](logo-cloud/mercury-etalon/), [testimonials](testimonials/mercury-etalon/), [stats](stats/mercury-etalon/), [trust](trust/mercury-etalon/); from 2026-12-15, now marked owner-etalon: [how-it-works](how-it-works/mercury-home/), [audience-split](audience-split/mercury-home/) |

Variants seen while measuring (recorded in each reference):

- **Wander** serves two homepages at random, about half the visits each: a one-screen collage with a search pill
  (filed today) and a dark photo hero with listing rows (filed 2026-12-15). Which one the owner saw is not known; both
  are kept.
- **Rivian** serves a European homepage to an en-GB browser (R2 teaser, mission, newsletter) and a US showroom to
  en-US. The European one is filed; the owner most likely saw it from Europe.
- **Mercury** served two heroes: a dark gradient with a two-line ~90px headline, and the landscape hero that is filed.
- **Byredo**: no separate splash intro played on a fresh load in headless Chromium or in Google Chrome. The hero motion
  that exists is a full-screen vertical scene carousel under a fixed wordmark, filed with its timings. If the owner saw
  a different intro, the site did not serve it to us on 2026-12-16.

## Shared traits

Benchmarks: Wander, Rivian, Cowboy, Mercury. Whole-page picks: On, Rapha, Polestar, Raycast. Values are measured;
the family class is read from the rendered font.

| | Wander | Rivian | Cowboy | Mercury | On | Rapha | Polestar | Raycast |
|---|---|---|---|---|---|---|---|---|
| Family (class) | Instrument Sans (grotesk) | Adventure, custom (grotesk) | Suisse Intl (neo-grotesk) | Arcadia + Arcadia Display, custom (grotesk) | On, custom (grotesk) + On Mono | Trade Gothic Next / Condensed (gothic, condensed caps) | Polestar Unica (neo-grotesk) | Inter (grotesk) + Geist Mono |
| Display size desktop / mobile | 52-56 / 47.5 | 56 (wordmark 448) / 44 (224) | 66-72 / 36-44 | 45-59 / 36-65 | 48 / 26-33 | 48 / 32 | 30, CTA 110 / 30, CTA 48 | 64 / 36 |
| Body | 14-18 | 14-16 | 13-16 | 14-18 | 12-16 | 12-14 | 16 | 13-18 |
| Display weight | 550 | 400-600 | 400 | 480 | 700 | 700 caps | 400 | 600 |
| Photo use | real inventory photos; tilted bordered cards; dark scrim in the classic variant | rounded video card under giant type; 2x2 photo cards | full-bleed lifestyle video; huge cropped product; real rider photo wall | product UI and soft 3D or painted illustration, little photography | full-bleed still life; portrait tiles; overlapping collage | full-bleed tight portraits; zero-gutter product row | moody full-bleed photo; b/w motion-blur break; studio side views | product UI in device frame; one bold art piece |
| Image ratios (w/h) | 1.0 cards, 0.8-1.2 collage | 1.78 media, 1.52 cards | 1.6 hero, 0.83 feature, 0.65 wall | 1.6-2.0 panels, 0.8 cards | 1.7 hero, 0.68-0.76 tiles, 1.0 products | 1.78 hero, 0.8 products | 1.86 hero, 2.33 cars | UI frames |
| Mobile media | re-laid out (collage becomes a fanned row) | portrait crop 0.46 | portrait crop 0.54 | re-laid out (panel above list) | portrait crop 0.49 | portrait crop 0.8 | portrait crop 0.52 | same art, narrower |
| Colour | #fffdf8 / #e6e3dc / #202020, blue search button | #f2f2f2, #06080b, #292929; amber #ffac03 | #f8f8f5, #1d1d1d; no accent | navy #171721, #ededf3 text; periwinkle #5266eb | white, black, grey #666666; amber tag #995c00 | white, #f2f2f2, black; navy only from the partner banner | white, black, #f0f0f0 | near-black, #9c9c9d grey; red art |
| Radius | 8, 12, pills | 12-16, pills | 8, pills | 4, 12, pills | 4, pills | 0 | 0 | 6-20 |
| Section spacing | 32-56 | 80-128 | 40 sides, 110 vertical | 72-128 | 64-76 | 32-128 | 32-112 | 96-224 |
| Motion | crossfades 200ms; skeleton pulse | spring via CSS `linear()` 700ms; fades 200ms | scroll reveals 600/900ms, stagger 300ms; scroll-lit list; split-flap counter | intro rise 670ms with a slight overshoot; blur tab swaps; 45s marquee | nav flip 300ms ease-out; panel slide 300ms; shimmer placeholders | header hides 200ms | 150-200ms UI only | fade-in-up 1000ms; staggered card slide-in 700ms |

What the eight have in common:

1. **One sans family per site, no serif.** Every pick sets everything in a grotesk; a monospace appears only as an
   accent (On prices, Cowboy counter, Raycast labels). The display weight is regular to semibold (400-600) on six of
   eight; only On and Rapha use bold, and Rapha only for condensed caps.
2. **Display about 3-4× body.** Display 45-72px on desktop over 14-18px body; mobile display drops to 26-48px. The
   biggest type is used as an image, not as a heading: Rivian's 448px "R2", Polestar's 110px CTA lines, On's 48px
   sport list.
3. **Photography is real, large and cropped twice.** Full-bleed or near full-bleed media in every hero except Mercury
   (illustration) and Raycast (art plus UI). Five serve a separate portrait crop on mobile (Rivian 0.46, On 0.49,
   Polestar 0.52, Cowboy 0.54, Rapha 0.8) rather than shrinking the desktop picture; Wander and Mercury re-lay the
   media out instead (fanned row, panel above the list). No stock-like people cutouts, no vector illustration.
4. **Near-monochrome with at most one accent.** Off-white or near-black grounds (#f2f2f2-#fffdf8, #06080b-#171721),
   text at #1d1d1d-#202020 rather than pure black on the lighter ones, and one accent used for one job (Rivian amber
   for the update CTA, Mercury periwinkle for "Open account", Wander blue for search). Cowboy, On, Polestar and Rapha
   have no accent at all.
5. **Low density, wide spacing.** Few elements per section and 80-128px vertical section spacing on the benchmarks;
   copy is a headline plus one line. Lists become chips (Cowboy), hairline accordions (Mercury) or giant text links
   (Polestar, On).
6. **Pills and small radii.** Buttons are full pills on six of eight; containers use 4-16px. Polestar and Rapha are
   square throughout.
7. **Quiet, CSS-only motion.** None of the eight loads GSAP, Lenis or a scroll library; all motion is CSS transitions
   and keyframes. UI responses take 150-300ms on ease-out curves; reveals take 600-1000ms with a 150-300ms stagger
   (Cowboy, Mercury, Raycast); long loops are slow (45s marquee, 5s timers). The only scroll-hijack is Byredo's hero,
   which the owner picked for that motion; none of the benchmarks hijacks scroll.

## Motion references

| Reference | What moves | Trigger | Timing |
|---|---|---|---|
| [Byredo hero](hero/byredo-etalon/) | full-screen scenes slide up under a fixed wordmark; product card leaves, then the next one rises | wheel or swipe | cut 600ms ease; card 300ms ease-in-out after 750ms; bullets 200ms |
| [Arc'teryx nav](nav/arcteryx-etalon/) | floating inset bar snaps to full width, corners square off, panel drops | click on a top item | 200ms linear each, chained by 0 / 200 / 400ms delays |
| [On nav](nav/on-etalon/) | transparent bar turns white, underline grows, panel slides in from the left with staggered links | hover | 300ms ease-out (delay 100ms); underline 200ms ease; panel 300ms ease-out from -30px |
| [Cowboy hero and features](hero/cowboy-etalon/) | headline, subline and CTA rise in sequence; feature words light up with scroll | scroll | opacity 600ms, transform 900ms, cubic-bezier(0.49,0.025,0.685,1), stagger 300ms |
| [Mercury hero and features](hero/mercury-etalon/) | section intros rise 50px; tab panels cross-fade with blur | scroll, tab change | 670ms cubic-bezier(0.28,1.1,0.74,1), delay 150ms; in 300ms, out 500ms blur |
| [Raycast hero and showcase](hero/raycast-etalon/) | headline then subline fade up 20px; cards slide in scaled from 0.9 | load, scroll | 1000ms ease, subline +1000ms; cards 700ms cubic-bezier(0.215,0.61,0.355,1) |

Frames are in the reference folders as `motion-NN.jpg`. No video files are kept.
