const QUOTES = [
  {
    role: 'Орендар',
    fact: 'Тернопіль · 3 доби',
    before: 'Брали Fabia в Андрія на три дні до Яремче. Він сам показав подряпину на бампері, ми все сфотографували при ньому — і ',
    highlight: 'при поверненні жодних питань. Депозит розблокували наступного дня.',
    after: '',
    name: 'Оксана',
    initials: 'ОК',
    context: 'Škoda Fabia · поїздка в Яремче',
  },
  {
    role: 'Власник',
    fact: 'Львів · 11 поїздок',
    before: 'Моя Octavia стояла під будинком, поки я на вахті в Польщі. ',
    highlight: 'За осінь — 11 поїздок і 9 400 грн чистими.',
    after: ' Ключі передає дружина, решта — в застосунку.',
    name: 'Тарас',
    initials: 'ТР',
    context: 'Здає Škoda Octavia з вересня',
  },
  {
    role: 'Орендар',
    fact: 'Ужгород · 1 доба',
    before: 'Треба було авто на один день, щоб зустріти маму на кордоні в Чопі. ',
    highlight: 'Знайшла Polo за 750 грн у сусіда за два квартали',
    after: ' й забрала о сьомій ранку.',
    name: 'Марія',
    initials: 'МР',
    context: 'VW Polo · поїздка до кордону',
  },
];

/**
 * Raycast-inspired editorial testimonials adapted to light ground:
 * monospace role/trip fact header + quote with highlighted key phrase in full ink + quiet author attribution.
 * No fake 5-star badges, no auto-playing carousel, no stock-photo faces.
 */
export function Testimonials() {
  return (
    <section data-section="testimonials" className="border-t border-border px-16 py-80 tablet:px-40 desktop:py-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex flex-col gap-16 tablet:flex-row tablet:items-end tablet:justify-between">
          <div className="flex max-w-text flex-col gap-12">
            <h2 className="font-heading text-2xl font-medium tracking-display text-text desktop:text-3xl">
              Що кажуть після поїздок
            </h2>
            <p className="text-base text-text-muted">
              Відгуки лишають лише ті, хто справді їздив або здавав авто через сервіс.
            </p>
          </div>
          <p data-component="stat" className="shrink-0 font-mono text-sm text-text-muted">
            <strong className="font-mono text-lg font-medium text-text">4,8 / 5</strong> · 2 140 відгуків
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-24 desktop:grid-cols-3">
          {QUOTES.map(q => (
            <li key={q.name}>
              <figure
                data-component="quote"
                className="flex h-full flex-col justify-between gap-24 rounded-lg border border-border bg-surface p-24 desktop:p-32"
              >
                <div className="flex flex-col gap-16">
                  <div className="flex items-center justify-between gap-12 border-b border-border pb-12 font-mono text-xs text-text-muted">
                    <span className="uppercase">{q.role}</span>
                    <span>{q.fact}</span>
                  </div>
                  <blockquote className="text-base text-text-muted desktop:text-lg">
                    «{q.before}
                    <span className="font-medium text-text">{q.highlight}</span>
                    {q.after}»
                  </blockquote>
                </div>

                <figcaption className="flex items-center gap-12 border-t border-border pt-16">
                  <span
                    data-component="avatar"
                    aria-hidden="true"
                    className="flex size-40 shrink-0 items-center justify-center rounded-full bg-surface-alt font-mono text-xs font-medium text-text"
                  >
                    {q.initials}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-base font-medium text-text">{q.name}</span>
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
