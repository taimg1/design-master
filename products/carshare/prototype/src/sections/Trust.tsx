import { ArrowRight } from 'lucide-react';
import { Icon } from '../components/Icon';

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
    text: 'Телефон, Telegram і Viber цілодобово, середній час відповіді — 4 хвилини. Евакуатор і підмінне авто — за наш рахунок.',
  },
];

export function Trust() {
  return (
    <section id="trust" data-section="trust" className="px-24 py-64 tablet:px-40 tablet:py-96">
      <div className="mx-auto grid max-w-page grid-cols-1 gap-40 rounded-lg bg-surface-alt p-24 tablet:p-64 desktop:grid-cols-12 desktop:gap-64">
        <div className="flex flex-col items-start gap-16 desktop:col-span-5">
          <h2 className="tracking-display text-2xl tablet:text-3xl">Поїздка застрахована, люди перевірені</h2>
          <p className="text-text-muted tablet:text-lg">
            Ви берете авто в людини, а не в компанії. Тому все, що зазвичай гарантує прокат, ми беремо на себе.
          </p>
          <a
            href="#terms"
            data-component="link"
            className="inline-flex items-center gap-8 rounded-sm py-12 font-semibold underline underline-offset-4 hover:text-accent-hover active:text-text-muted"
          >
            Умови страхування й депозиту <Icon as={ArrowRight} size={18} />
          </a>
        </div>

        <dl className="grid grid-cols-1 gap-x-40 gap-y-32 tablet:grid-cols-2 desktop:col-span-7">
          {GUARANTEES.map(g => (
            <div key={g.title} className="flex flex-col gap-8 border-t border-border pt-24">
              <dt className="flex flex-col gap-8">
                <span data-component="stat" className="font-mono text-xl font-medium">{g.figure}</span>
                <span className="text-lg font-semibold">{g.title}</span>
              </dt>
              <dd className="text-text-muted">{g.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
