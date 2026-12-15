const QUOTES = [
  {
    quote: 'Брали Fabia в Андрія на три дні до Яремче. Він сам показав подряпину на бампері, ми все сфотографували при ньому — і при поверненні жодних питань. Депозит розблокували наступного дня.',
    name: 'Оксана',
    initials: 'О',
    context: 'Тернопіль · Škoda Fabia, 3 доби в Яремчі',
  },
  {
    quote: 'Моя Octavia стояла під будинком, поки я на вахті в Польщі. За осінь — 11 поїздок і 9 400 грн чистими. Ключі передає дружина, решта — в застосунку.',
    name: 'Тарас',
    initials: 'Т',
    context: 'Львів · здає Škoda Octavia з вересня',
  },
  {
    quote: 'Треба було авто на один день, щоб зустріти маму на кордоні в Чопі. Знайшла Polo за 750 грн у сусіда за два квартали й забрала о сьомій ранку.',
    name: 'Марія',
    initials: 'М',
    context: 'Ужгород · VW Polo, 1 доба до кордону',
  },
];

export function Testimonials() {
  return (
    <section data-section="testimonials" className="px-24 py-64 tablet:px-40 tablet:py-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex flex-col gap-12">
          <h2 className="max-w-text tracking-display text-2xl tablet:text-3xl">Що кажуть після поїздок</h2>
          <p className="text-text-muted">4,8 з 5 — середня оцінка за 2 140 відгуків, які лишають лише ті, хто справді їздив.</p>
        </header>

        <ul className="grid grid-cols-1 gap-40 desktop:grid-cols-3 desktop:gap-0 desktop:divide-x desktop:divide-border">
          {QUOTES.map(q => (
            <li key={q.name} className="desktop:px-32 desktop:first:pl-0 desktop:last:pr-0">
              <figure data-component="quote" className="flex h-full flex-col justify-between gap-24 border-t border-border pt-24 desktop:border-t-0 desktop:pt-0">
                <blockquote className="font-heading text-xl">«{q.quote}»</blockquote>
                <figcaption className="flex items-center gap-12">
                  <span data-component="avatar" aria-hidden="true" className="flex size-40 shrink-0 items-center justify-center rounded-full bg-surface-alt font-heading text-base font-medium">
                    {q.initials}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-semibold">{q.name}</span>
                    <span className="text-sm text-text-muted">{q.context}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
