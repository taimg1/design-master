import { ArrowLink } from '../components/Button';
import { stagger } from '../lib/motion';

const GUARANTEES = [
  {
    figure: '500 000 грн',
    title: 'Страховка на кожну поїздку',
    text: 'КАСКО від страхової компанії-партнера: пошкодження, викрадення й відповідальність перед іншими водіями. Ваша франшиза — не більше 5 000 грн.',
  },
  {
    figure: 'Дія + права',
    title: 'Перевіряємо обидві сторони',
    text: 'Водіїв — за паспортом у Дії, посвідченням і стажем від 2 років. Власників — ще й за техпаспортом і полісом ОСЦПВ.',
  },
  {
    figure: '3 000 грн',
    title: 'Депозит блокуємо, а не списуємо',
    text: 'Сума залежить від авто: від 3 000 до 10 000 грн. Блокування знімаємо протягом 3 днів після повернення без пошкоджень.',
  },
  {
    figure: '24/7',
    title: 'Підтримка й евакуатор по Україні',
    text: 'Телефон, Telegram і Viber цілодобово, середня відповідь — 4 хвилини. Евакуатор і підмінне авто — за наш рахунок.',
  },
];

/**
 * Wander (trust): plain-language guarantees in a 2×2 grid on a dark inset tray, not a full-bleed black chapter.
 * Cowboy (trust): one big plain claim at regular weight and numbered topics on hairlines (01–04).
 */
export function Trust() {
  return (
    <section id="trust" data-section="trust" data-reveal className="px-16 pt-80 tablet:px-40 tablet:pt-96">
      <div className="mx-auto flex max-w-page flex-col gap-56 rounded-lg bg-surface-inverse px-24 py-40 text-text-inverse tablet:px-56 tablet:py-80">
        <header className="flex flex-col gap-16 desktop:grid desktop:grid-cols-12 desktop:items-end desktop:gap-32">
          <h2 className="rv text-2xl font-regular tracking-display tablet:text-4xl desktop:col-span-8">
            Ви берете авто в людини, а&nbsp;гарантії — у&nbsp;нас
          </h2>
          <div className="rv flex flex-col items-start gap-8 desktop:col-span-4" style={stagger(1)}>
            <p className="text-text-inverse-muted">Усе, що зазвичай обіцяє прокат, ми беремо на себе — з сумами й строками.</p>
            <ArrowLink href="#terms" tone="inverse">Умови страхування й депозиту</ArrowLink>
          </div>
        </header>

        <dl className="grid grid-cols-1 gap-x-56 gap-y-40 tablet:grid-cols-2">
          {GUARANTEES.map((g, i) => (
            <div key={g.title} className="rv flex flex-col gap-12 border-t border-text-muted pt-24" style={stagger(2 + i)}>
              <dt className="flex flex-col gap-8">
                <span className="flex items-baseline justify-between gap-16">
                  <span className="text-lg font-medium">{g.title}</span>
                  <span className="font-mono text-xs text-text-inverse-muted">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <span data-component="stat" className="font-mono text-2xl">{g.figure}</span>
              </dt>
              <dd className="max-w-text text-text-inverse-muted">{g.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
