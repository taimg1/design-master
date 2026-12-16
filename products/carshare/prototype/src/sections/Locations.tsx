import { useState } from 'react';
import { ArrowLink } from '../components/Button';
import { cx } from '../components/cx';
import { CITIES, TOTAL_CARS } from '../data/cities';
import { formatNumber } from '../lib/format';
import { stagger } from '../lib/motion';

/**
 * On (features) and Polestar: places as a big typographic list with an arrow per item, one photo beside it that
 * follows the hovered or focused city. Ordered by the number of cars. Phones: the list alone, counts under each name.
 */
export function Locations({ onPick, forceActive, force, note }: {
  note?: string;
  onPick: (cityId: string) => void;
  /** states.html only. */
  forceActive?: string;
  force?: Record<string, string>;
}) {
  const [active, setActive] = useState(forceActive ?? CITIES[0].id);
  const shown = CITIES.find(c => c.id === active) ?? CITIES[0];

  return (
    <section id="locations" data-section="locations" data-reveal className="px-16 pt-80 tablet:px-40 tablet:pt-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex flex-col gap-16 tablet:flex-row tablet:items-end tablet:justify-between">
          <div className="flex max-w-text flex-col gap-12">
            <h2 className="rv tracking-display text-2xl tablet:text-3xl">Сім міст заходу — {TOTAL_CARS} авто</h2>
            <p className="rv text-text-muted" style={stagger(1)}>
              Від найбільшого вибору до найменшого. Забрати авто можна в місті або домовитися про доставку до 30 км.
            </p>
          </div>
          <ArrowLink href="#map" className="rv shrink-0 self-start tablet:self-auto">Усі авто на карті</ArrowLink>
        </header>
        {note && <p className="font-mono text-xs text-text-muted">{note}</p>}

        <div className="grid grid-cols-1 gap-56 desktop:grid-cols-12">
          <ul className="flex flex-col border-t border-border desktop:col-span-7">
            {CITIES.map(c => {
              const isActive = c.id === active;
              return (
                <li key={c.id} className="border-b border-border">
                  <a
                    href="#cars"
                    data-component="link"
                    data-force={force?.[c.id]}
                    onClick={e => { e.preventDefault(); onPick(c.id); }}
                    onPointerEnter={() => setActive(c.id)}
                    onFocus={() => setActive(c.id)}
                    className="group/city flex items-center justify-between gap-16 rounded-sm py-16"
                  >
                    <span className="flex flex-col gap-4">
                      <span className={cx(
                        'text-xl tracking-display transition-colors duration-(--duration-fast) ease-out tablet:text-2xl',
                        isActive ? 'text-text' : 'text-text-muted group-hover/city:text-text',
                      )}>
                        {c.name}
                      </span>
                      <span className="text-sm text-text-muted">
                        <span className="font-mono">{c.cars}</span> авто · від <span className="font-mono">{formatNumber(c.fromPrice)}</span> грн / доба
                        <span>{c.freeThisWeekend > 0 ? ` · ${c.freeThisWeekend} вільні на вихідні` : ' · усі зайняті на вихідні'}</span>
                      </span>
                    </span>
                    <span aria-hidden="true" className="text-xl text-text-muted transition-transform duration-(--duration-fast) ease-out group-hover/city:translate-x-4 group-hover/city:text-text">→</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div data-component="image" className="relative hidden aspect-4/5 overflow-hidden rounded-lg bg-surface-alt desktop:col-span-5 desktop:block">
            {CITIES.map(c => (
              <img
                key={c.id}
                src={c.photo}
                alt={c.id === shown.id ? c.alt : ''}
                aria-hidden={c.id !== shown.id || undefined}
                decoding="async"
                className={cx('absolute inset-0 size-full object-cover transition-opacity duration-(--duration-base) ease-out', c.id === shown.id ? 'opacity-100' : 'opacity-0')}
              />
            ))}
            <span className="absolute bottom-16 left-16 rounded-full bg-surface px-12 py-4 text-xs font-medium">{shown.name}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
