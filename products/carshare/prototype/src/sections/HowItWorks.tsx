import { Plus } from 'lucide-react';
import { useId, useState } from 'react';
import golfPhoto from '../assets/photos/car-golf-variant.webp';
import octaviaPhoto from '../assets/photos/car-octavia.webp';
import lvivPhoto from '../assets/photos/city-lviv.webp';
import roadPhoto from '../assets/photos/road-carpathians.webp';
import { cx } from '../components/cx';
import { Icon } from '../components/Icon';

export const HOW_STEPS = [
  {
    num: '01',
    title: 'Знайдіть авто поруч',
    text: 'Вкажіть місто й дати — побачите справжні фото машин, точну адресу двору, ціну за добу вже зі страховкою КАСКО та відгуки водіїв після поїздок.',
    meta: 'Фільтр за коробкою, пальним і бюджетом',
    photo: roadPhoto,
    alt: 'Дорога через хвойний ліс у тумані, Карпати',
    caption: 'Від пошуку до виїзду на трасу — без офісу прокату й черг',
    position: 'object-bottom',
  },
  {
    num: '02',
    title: 'Домовтеся з власником',
    text: 'Напишіть у чаті, де й коли зручно забрати ключі. Власник підтверджує бронювання до 2 годин, інакше гроші автоматично повертаються на картку.',
    meta: 'Підтвердження за 10–60 хв · верифікація через Дію',
    photo: octaviaPhoto,
    alt: 'Срібна Škoda Octavia на вечірній вулиці Львова',
    caption: 'Прямий чат із власником без кол-центрів і посередників',
    position: 'object-center',
  },
  {
    num: '03',
    title: 'Заберіть авто з фотоперевіркою',
    text: 'Разом із власником зробіть 12 кадрів у застосунку: кузов, салон, пробіг і рівень пального. Фото фіксуються в поїздці й захищають обидві сторони.',
    meta: '12 кадрів огляду · страховка до 500 000 грн активна одразу',
    photo: golfPhoto,
    alt: 'Червоний Volkswagen Golf Variant на вулиці Калуша',
    caption: 'Огляд займає 5 хвилин — без паперових актів',
    position: 'object-center',
  },
  {
    num: '04',
    title: 'Поверніть і залиште відгук',
    text: 'Привезіть авто з тим самим рівнем пального й повторіть фото. Депозит розблоковуємо автоматично протягом 3 днів без жодних заяв.',
    meta: 'Автоматичне зняття блокування депозиту за 3 дні',
    photo: lvivPhoto,
    alt: 'Бруківка старого Львова з авто в кінці вулиці',
    caption: 'Повернення у домовленому дворі й миттєва перевірка стану',
    position: 'object-center',
  },
];

/**
 * Mercury-inspired numbered hairline accordion paired with a live photo panel that follows the active step.
 */
export function HowItWorks({
  initialStep = 0,
  force,
  compact,
}: {
  initialStep?: number;
  force?: Record<number, string>;
  compact?: boolean;
} = {}) {
  const uid = useId();
  const [active, setActive] = useState(initialStep);
  const current = HOW_STEPS[active] ?? HOW_STEPS[0];

  const list = (
    <ol className="flex flex-col border-t border-border">
      {HOW_STEPS.map((step, i) => {
        const isOpen = active === i;
        return (
          <li
            key={step.num}
            data-component="step"
            data-state={isOpen ? 'open' : 'closed'}
            className="border-b border-border"
          >
            <h3>
              <button
                type="button"
                id={`${uid}-btn-${i}`}
                data-component="accordion"
                data-force={force?.[i]}
                aria-expanded={isOpen}
                aria-controls={`${uid}-panel-${i}`}
                onClick={() => setActive(i)}
                className="group flex w-full cursor-pointer items-baseline gap-16 rounded-sm py-24 text-left transition-colors duration-(--duration-fast) ease-out"
              >
                <span className={cx('w-32 shrink-0 font-mono text-sm transition-colors duration-(--duration-fast) ease-out', isOpen ? 'text-text' : 'text-text-muted')}>
                  {step.num}
                </span>
                <span
                  className={cx(
                    'flex-1 font-heading text-lg font-medium tracking-display transition-colors duration-(--duration-fast) ease-out desktop:text-xl',
                    isOpen ? 'text-text' : 'text-text-muted group-hover:text-text',
                    force?.[i] === 'hover' && 'text-text',
                  )}
                >
                  {step.title}
                </span>
                <Icon
                  as={Plus}
                  size={18}
                  className={cx(
                    'shrink-0 self-center text-text-muted transition-transform duration-(--duration-base) ease-out',
                    isOpen && 'rotate-45 text-text',
                  )}
                />
              </button>
            </h3>
            <div
              id={`${uid}-panel-${i}`}
              role="region"
              aria-labelledby={`${uid}-btn-${i}`}
              hidden={!isOpen}
              className="flex flex-col gap-12 pb-24 pl-40 tablet:pl-56"
            >
              <p className="max-w-text text-base text-text-muted">{step.text}</p>
              <p className="font-mono text-xs text-text-muted">{step.meta}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );

  if (compact) return list;

  return (
    <section id="how" data-section="how-it-works" className="px-16 py-80 tablet:px-40 desktop:py-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex max-w-text flex-col gap-12">
          <h2 className="font-heading text-2xl font-medium tracking-display text-text desktop:text-3xl">
            Як це працює
          </h2>
          <p className="text-base text-text-muted desktop:text-lg">
            Чотири кроки від пошуку до повернення ключів. Без офісу прокату й черг — лише ви, власник і застосунок.
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-32 desktop:grid-cols-12 desktop:gap-56">
          <div className="desktop:col-span-5">{list}</div>

          <figure className="order-first flex flex-col gap-12 desktop:order-last desktop:col-span-7">
            <div data-component="image" className="aspect-4/3 overflow-hidden rounded-lg bg-surface-alt">
              <img
                key={current.num}
                src={current.photo}
                alt={current.alt}
                width={1200}
                height={900}
                className={cx('size-full object-cover', current.position)}
              />
            </div>
            <figcaption className="flex items-baseline justify-between gap-16 text-sm text-text-muted">
              <span>{current.caption}</span>
              <span className="shrink-0 font-mono text-xs">{current.num} / 04</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
