import { ArrowRight } from 'lucide-react';
import { Icon } from '../components/Icon';

const GUARANTEES = [
  {
    num: '01',
    figure: '500 000 грн',
    title: 'Страховка на кожну поїздку',
    text: 'КАСКО від страхової компанії-партнера: пошкодження, викрадення й відповідальність перед іншими водіями. Ваша франшиза — не більше 5 000 грн.',
  },
  {
    num: '02',
    figure: 'Дія + права',
    title: 'Перевіряємо обидві сторони',
    text: 'Водіїв — за паспортом у Дії, посвідченням і стажем від 2 років. Власників — ще й за техпаспортом і полісом ОСЦПВ.',
  },
  {
    num: '03',
    figure: '3 000 грн',
    title: 'Депозит блокуємо, а не списуємо',
    text: 'Сума залежить від авто: від 3 000 до 10 000 грн. Блокування знімаємо протягом 3 днів після повернення без пошкоджень.',
  },
  {
    num: '04',
    figure: '24/7',
    title: 'Підтримка й евакуатор по Україні',
    text: 'Телефон, Telegram і Viber цілодобово, середній час відповіді — 4 хвилини. Евакуатор і підмінне авто — за наш рахунок.',
  },
];

/**
 * Wander dark inset tray + Cowboy numbered hairline rhythm:
 * four concrete, plain-language guarantees in a calm 2x2 grid with no decorative shield badges.
 */
export function Trust() {
  return (
    <section id="trust" data-section="trust" className="px-16 py-80 tablet:px-40 desktop:py-96">
      <div className="mx-auto grid max-w-page grid-cols-1 gap-40 rounded-lg bg-surface-inverse p-24 text-text-inverse tablet:p-40 desktop:grid-cols-12 desktop:gap-56 desktop:p-56">
        <div className="flex flex-col items-start justify-between gap-24 desktop:col-span-5">
          <div className="flex flex-col gap-16">
            <p className="font-mono text-xs text-text-inverse-muted uppercase">Гарантії поїздки</p>
            <h2 className="font-heading text-2xl font-medium tracking-display text-text-inverse desktop:text-3xl">
              Поїздка застрахована, люди перевірені
            </h2>
            <p className="text-base text-text-inverse-muted desktop:text-lg">
              Ви берете авто в людини, а не в компанії. Тому все, що зазвичай гарантує прокат, ми беремо на себе.
            </p>
          </div>
          <a
            href="#terms"
            data-component="link"
            className="group inline-flex items-center gap-8 rounded-sm py-12 text-base font-medium text-text-inverse underline underline-offset-4 focus-visible:outline-text-inverse"
          >
            <span>Умови страхування й депозиту</span>
            <Icon as={ArrowRight} size={18} className="transition-transform duration-(--duration-fast) ease-out group-hover:translate-x-4" />
          </a>
        </div>

        <dl className="grid grid-cols-1 gap-x-40 gap-y-32 tablet:grid-cols-2 desktop:col-span-7">
          {GUARANTEES.map(g => (
            <div key={g.num} className="flex flex-col gap-12 border-t border-border-strong pt-24">
              <dt className="flex flex-col gap-8">
                <div className="flex items-baseline justify-between gap-12">
                  <span data-component="stat" className="font-mono text-xl font-medium text-text-inverse">
                    {g.figure}
                  </span>
                  <span className="font-mono text-xs text-text-inverse-muted">{g.num}</span>
                </div>
                <span className="text-base font-medium text-text-inverse">{g.title}</span>
              </dt>
              <dd className="text-sm text-text-inverse-muted">{g.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
