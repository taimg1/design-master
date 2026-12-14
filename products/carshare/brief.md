# carshare — product brief (pilot)

A realistic demo landing page for peer-to-peer car sharing in western Ukraine: people rent cars from their owners
nearby, owners earn on cars that would otherwise stand idle. This is a pilot of the design-bot system, not a real
business; everything must still look and read like a real, trustworthy service.

## Audience and context
- Renters: 22-40, live in or travel to Lviv, Ivano-Frankivsk, Ternopil, Uzhhorod, Lutsk, Rivne, Chernivtsi; want a
  car for a weekend in the Carpathians, a trip to the border, or a day of errands; price-sensitive, distrust
  "too good" offers.
- Owners: 28-55, have a car that stands idle on weekdays or while abroad; main worries are damage, insurance and who
  the renter is.
- Language: Ukrainian. Currency: UAH (`900 грн / доба`). Phone-first: most visits on mobile.

## Page: `index` (landing), blocks in order
| # | data-section | Content |
|---|---|---|
| 1 | `nav` | logo, links (Як це працює, Авто, Власникам, Питання), sign-in, primary action «Знайти авто» |
| 2 | `hero` | concrete headline about renting a car from a neighbour in western Ukraine; search: city, dates; real photo of a car in a recognisable western-Ukrainian setting |
| 3 | `how-it-works` | 3-4 steps for renters: find, agree with the owner, pick up with a photo check, return |
| 4 | `catalog-grid` | 6 car cards: photo, model + year, city, price per day, rating, transmission/fuel/seats; sort by price |
| 5 | `trust` | insurance per trip (with a concrete coverage amount), verified owners and renters, 24/7 support, deposit terms |
| 6 | `audience-split` | renters vs owners; owners side: earn per month estimate, «Здати авто» action |
| 7 | `locations` | the seven cities with car counts, link per city |
| 8 | `testimonials` | 3 specific quotes: name, city, what they rented or earned |
| 9 | `faq` | 6-8 real questions (deposit, insurance, mileage limit, driving abroad, fuel, cancellation) |
| 10 | `footer` | grouped links, legal, contacts (phone, Telegram, Viber) |

States to design (`states.html`): search field (empty, filled, error: dates in the past), date picker open, buttons,
car card (default, hover, loading skeleton, unavailable), FAQ item (closed, open), empty catalog («Немає авто на ці
дати»), mobile nav open.

## Constraints
- Copy is plausible working copy; it is not graded. No English placeholders.
- No gradients, no 3D illustrations, no stock photos of handshakes. Real car photos (licensed, e.g. Unsplash).
- Must read well on a 390px phone first.
