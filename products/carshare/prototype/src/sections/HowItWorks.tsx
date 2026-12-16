import { Plus } from 'lucide-react';
import { useId, useState } from 'react';
import lviv from '../assets/photos/city-lviv.webp';
import audi from '../assets/photos/car-audi-a3.webp';
import golf from '../assets/photos/car-golf-variant.webp';
import road from '../assets/photos/road-carpathians.webp';
import { ArrowLink } from '../components/Button';
import { cx } from '../components/cx';
import { Icon } from '../components/Icon';
import { stagger } from '../lib/motion';

const STEPS = [
  {
    title: 'Знайдіть авто поруч',
    text: 'Вкажіть місто й дати — побачите справжні фото машин, адресу двору, ціну за добу вже зі страховкою та відгуки після поїздок.',
    photo: lviv, alt: 'Авто на бруківці старого Львова',
  },
  {
    title: 'Домовтеся з власником',
    text: 'Напишіть у чаті, де й коли зручно забрати авто. Власник підтверджує бронь до 2 годин, інакше гроші повертаються самі.',
    photo: audi, alt: 'Білий Audi A3 біля будинку власника в Івано-Франківську',
  },
  {
    title: 'Заберіть авто з фотоперевіркою',
    text: 'Разом із власником зробіть 12 кадрів у застосунку: кузов, салон, пробіг і пальне. Фото зберігаються в поїздці.',
    photo: golf, alt: 'Червоний Volkswagen Golf Variant перед поїздкою',
  },
  {
    title: 'Поверніть і залиште відгук',
    text: 'Привезіть авто з тим самим рівнем пального й повторіть фото. Депозит розблокуємо протягом 3 днів.',
    photo: road, alt: 'Дорога крізь ялиновий ліс у Карпатах',
  },
];

/**
 * Mercury (how-it-works): hairline accordion of numbered steps, one open at a time, and one picture beside it that
 * follows the open step (cross-fade 300 ms). Closed titles are muted so the open step reads first.
 */
export function HowItWorks({ initiallyOpen = 0, force, note }: { initiallyOpen?: number; force?: Record<number, string>; note?: string } = {}) {
  const id = useId();
  const [open, setOpen] = useState(initiallyOpen);

  return (
    <section id="how" data-section="how-it-works" data-reveal className="px-16 pt-80 tablet:px-40 tablet:pt-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex max-w-text flex-col gap-12">
          <h2 className="rv tracking-display text-2xl tablet:text-3xl">Як це працює</h2>
          <p className="rv text-text-muted tablet:text-lg" style={stagger(1)}>Чотири кроки від пошуку до повернення ключів — без офісу прокату й черг.</p>
        </header>
        {note && <p className="font-mono text-xs text-text-muted">{note}</p>}

        <div className="grid grid-cols-1 gap-24 desktop:grid-cols-12 desktop:gap-56">
          <div data-component="image" className="rv relative aspect-4/3 overflow-hidden rounded-lg bg-surface-alt desktop:order-2 desktop:col-span-7" style={stagger(2)}>
            {STEPS.map((s, i) => (
              <img
                key={s.title}
                src={s.photo}
                alt={i === open ? s.alt : ''}
                aria-hidden={i !== open || undefined}
                decoding="async"
                className={cx('absolute inset-0 size-full object-cover transition-opacity duration-(--duration-base) ease-out', i === open ? 'opacity-100' : 'opacity-0')}
              />
            ))}
          </div>

          <div className="flex flex-col gap-24 desktop:col-span-5">
            <ol data-component="accordion" className="flex flex-col border-t border-border">
              {STEPS.map((s, i) => {
                const isOpen = i === open;
                return (
                  <li key={s.title} data-component="step" data-state={isOpen ? 'open' : 'closed'} className="border-b border-border">
                    <h3>
                      <button
                        type="button"
                        id={`${id}-s${i}`}
                        aria-expanded={isOpen}
                        aria-controls={`${id}-p${i}`}
                        data-force={force?.[i]}
                        onClick={() => setOpen(i)}
                        className={cx(
                          'group flex w-full cursor-pointer items-baseline gap-16 rounded-sm py-24 text-left transition-colors duration-(--duration-fast) ease-out active:bg-surface-alt',
                          isOpen ? 'text-text' : 'text-text-muted hover:text-text active:text-text',
                        )}
                      >
                        <span className="w-40 shrink-0 font-mono text-sm text-text-muted">{String(i + 1).padStart(2, '0')}</span>
                        <span className="flex-1 text-lg tablet:text-xl">{s.title}</span>
                        <Icon as={Plus} className={cx('shrink-0 self-center text-text-muted transition-transform duration-(--duration-base) ease-out', isOpen && 'rotate-45')} />
                      </button>
                    </h3>
                    <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-s${i}`} hidden={!isOpen} className="pb-24 pl-56 text-text-muted">
                      {s.text}
                    </div>
                  </li>
                );
              })}
            </ol>
            <ArrowLink href="#top" className="self-start">Знайти авто на вихідні</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
