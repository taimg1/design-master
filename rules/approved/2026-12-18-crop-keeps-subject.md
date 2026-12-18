# When a photo's frame changes ratio across viewports, keep its subject (what the alt names) in view at 390, 768 and 1280
Layer: L2 · Section types: hero, how-it-works (any block with a photo)
Approved: owner, 2026-12-18 (batch 1, PR #32)
Evidence: seen 2 times (2 PRs)
- [#13](https://github.com/taimg1/design-master/pull/13) round 1: on a 390 px phone the search card covered the red car, and 57% of the hero showed only wall and leaves.
- [#14](https://github.com/taimg1/design-master/pull/14) round 1: a 3:4 photo of a road with `object-position: 50% 50%` in a 4:3 frame cut the road out completely. Only fog and treetops were left, which contradicted the alt.

Before: `rules/approved/img/2026-12-18-crop-keeps-subject-before.jpg` (#14 `596a004`, how-it-works photo at 390. `object-position: 50% 50%`; alt «Дорога через хвойний ліс у тумані».)
After: `rules/approved/img/2026-12-18-crop-keeps-subject-after.jpg` (#14 `9a7a219`, `object-bottom desktop:object-center`; the road is in frame.)
Why: a photo picked for its subject on desktop becomes decoration on a phone when the frame turns from portrait to landscape. The alt then describes something nobody can see.
Check: a rubric line for the critic, added to the `image` rule in `catalog/components.json`: "the subject named in alt is visible at 390, 768 and 1280; object-position set per breakpoint when the frame ratio changes". This cannot be measured automatically yet.
