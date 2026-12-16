import { useId, useState } from 'react';
import golf from '../assets/photos/car-golf-variant.webp';
import octavia from '../assets/photos/car-octavia.webp';
import audi from '../assets/photos/car-audi-a3.webp';
import { cx } from '../components/cx';
import { stagger } from '../lib/motion';

const STORIES = [
  {
    quote: 'Брали Golf Variant в Ігоря на три дні до Яремче. Він сам показав подряпину на бампері, ми все сфотографували при ньому — і при поверненні жодних питань. Депозит розблокували наступного дня.',
    name: 'Оксана', initials: 'О', context: 'Тернопіль · VW Golf Variant, 3 доби в Яремчі',
    photo: golf, alt: 'Червоний Volkswagen Golf Variant, на якому Оксана їздила до Яремче',
  },
  {
    quote: 'Моя Octavia стояла під будинком, поки я на вахті в Польщі. За осінь — 11 поїздок і 9 400 грн чистими. Ключі передає дружина, решта — в застосунку.',
    name: 'Тарас', initials: 'Т', context: 'Львів · здає Škoda Octavia з вересня',
    photo: octavia, alt: 'Škoda Octavia Тараса на вечірній вулиці Львова',
  },
  {
    quote: 'Треба було авто на один день, щоб зустріти маму на кордоні в Чопі. Знайшла Audi за 1 100 грн у сусідки за два квартали й забрала о сьомій ранку.',
    name: 'Марія', initials: 'М', context: 'Ужгород · Audi A3, 1 доба до кордону',
    photo: audi, alt: 'Білий Audi A3, який Марія взяла на поїздку до кордону',
  },
];

/**
 * Mercury (testimonials): one wide photo frame per story with the quote set inside it, and story segments underneath
 * to switch between them. No auto-play: a story changes only when the reader picks it.
 * Phones: the quote sits under the photo instead of on it.
 */
export function Testimonials({ initial = 0, force, note }: { initial?: number; force?: Record<number, string>; note?: string } = {}) {
  const id = useId();
  const [current, setCurrent] = useState(initial);
  const story = STORIES[current];

  return (
    <section id="stories" data-section="testimonials" data-reveal className="px-16 pt-80 tablet:px-40 tablet:pt-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex max-w-text flex-col gap-12">
          <h2 className="rv tracking-display text-2xl tablet:text-3xl">Що кажуть після поїздок</h2>
          <p className="rv text-text-muted" style={stagger(1)}>4,8 з 5 за 2 140 відгуків — їх лишають лише ті, хто справді їздив.</p>
        </header>
        {note && <p className="font-mono text-xs text-text-muted">{note}</p>}

        <div className="rv flex flex-col gap-24" style={stagger(2)}>
          <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-t${current}`} className="relative flex flex-col gap-16 desktop:block">
            <div data-component="image" className="aspect-4/3 overflow-hidden rounded-lg bg-surface-alt desktop:aspect-2/1">
              <img key={story.photo} src={story.photo} alt={story.alt} decoding="async" className="size-full object-cover" />
            </div>
            <figure data-component="quote" className="flex flex-col gap-24 desktop:absolute desktop:bottom-24 desktop:left-24 desktop:max-w-text desktop:rounded-md desktop:bg-surface desktop:p-32">
              <blockquote className="text-lg tablet:text-xl">«{story.quote}»</blockquote>
              <figcaption className="flex items-center gap-12">
                <span data-component="avatar" aria-hidden="true" className="flex size-40 shrink-0 items-center justify-center rounded-full bg-surface-alt text-base font-medium">
                  {story.initials}
                </span>
                <span className="flex flex-col">
                  <span className="font-medium">{story.name}</span>
                  <span className="text-sm text-text-muted">{story.context}</span>
                </span>
              </figcaption>
            </figure>
          </div>

          <div role="tablist" aria-label="Історії" data-component="tabs" className="grid grid-cols-3 gap-8 tablet:gap-24">
            {STORIES.map((s, i) => {
              const selected = i === current;
              return (
                <button
                  key={s.name}
                  id={`${id}-t${i}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${id}-panel`}
                  data-force={force?.[i]}
                  onClick={() => setCurrent(i)}
                  className={cx(
                    'group flex cursor-pointer flex-col gap-12 rounded-sm pt-4 pb-12 text-left text-sm active:bg-surface-alt transition-colors duration-(--duration-fast) ease-out',
                    selected ? 'text-text' : 'text-text-muted hover:text-text active:text-text',
                  )}
                >
                  <span aria-hidden="true" className={cx('h-4 w-full rounded-full transition-colors duration-(--duration-base) ease-out', selected ? 'bg-surface-inverse' : 'bg-border group-hover:bg-border-strong')} />
                  <span className="font-medium">{s.name}</span>
                  <span className="hidden text-text-muted tablet:block">{s.context}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
