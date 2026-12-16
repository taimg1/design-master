import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { cx } from '../components/cx';
import { Icon } from '../components/Icon';
import { CITIES, TOTAL_CARS, type City } from '../data/cities';
import { formatNumber } from '../lib/format';

const weekend = (city: City) =>
  city.freeThisWeekend > 0 ? `${city.freeThisWeekend} вільні на вихідні` : 'Усі зайняті на вихідні';

/**
 * Editorial directory + live city photo panel (Cowboy locations split + Polestar/On hairline list):
 * distinct structure from catalog-grid so neighbouring sections never repeat the same card grid.
 * All 7 cities are real interactive text links ordered by car count, with eager photography.
 */
export function Locations({ onPick }: { onPick: (cityId: string) => void }) {
  const [featuredId, setFeaturedId] = useState<string>(CITIES[0].id);
  const featured = CITIES.find(c => c.id === featuredId) ?? CITIES[0];

  return (
    <section id="locations" data-section="locations" className="border-t border-border px-16 py-80 tablet:px-40 desktop:py-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex flex-col gap-16 tablet:flex-row tablet:items-end tablet:justify-between">
          <div className="flex max-w-text flex-col gap-12">
            <h2 className="font-heading text-2xl font-medium tracking-display text-text desktop:text-3xl">
              Сім міст заходу — {TOTAL_CARS} авто
            </h2>
            <p className="text-base text-text-muted desktop:text-lg">
              Від найбільшого вибору до найменшого. Забрати авто можна в місті або домовитися про доставку до 30 км.
            </p>
          </div>
          <a
            href="#map"
            data-component="link"
            className="group inline-flex shrink-0 items-center gap-8 rounded-sm py-12 text-base font-medium text-text"
          >
            <span>Усі авто на карті</span>
            <Icon as={ArrowRight} size={18} className="transition-transform duration-(--duration-fast) ease-out group-hover:translate-x-4" />
          </a>
        </header>

        <div className="grid grid-cols-1 items-start gap-32 desktop:grid-cols-12 desktop:gap-56">
          <ul className="flex flex-col border-t border-border desktop:col-span-7">
            {CITIES.map((city, i) => {
              const isSelected = city.id === featured.id;
              return (
                <li key={city.id} className="border-b border-border">
                  <a
                    href="#cars"
                    data-component="link"
                    onMouseEnter={() => setFeaturedId(city.id)}
                    onFocus={() => setFeaturedId(city.id)}
                    onClick={e => {
                      e.preventDefault();
                      setFeaturedId(city.id);
                      onPick(city.id);
                    }}
                    className={cx(
                      'group flex items-center justify-between gap-16 rounded-sm py-16 transition-colors duration-(--duration-fast) ease-out',
                      isSelected ? 'text-text' : 'text-text-muted hover:text-text',
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-16">
                      {/* Compact thumbnail on mobile/tablet where the side preview panel is below */}
                      <span data-component="image" className="size-56 shrink-0 overflow-hidden rounded-sm bg-surface-alt desktop:hidden">
                        <img src={city.photo} alt={city.alt} width={800} height={600} className="size-full object-cover" />
                      </span>
                      <span className="hidden w-24 shrink-0 font-mono text-xs text-text-muted desktop:inline">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="flex min-w-0 flex-col gap-4">
                        <span className="font-heading text-lg font-medium tracking-display text-text desktop:text-xl">
                          {city.name}
                        </span>
                        <span className="flex flex-wrap items-center gap-x-12 gap-y-4 text-xs text-text-muted tablet:text-sm">
                          <span className="font-mono">{city.cars} авто · від {formatNumber(city.fromPrice)} грн</span>
                          <span className="inline-flex items-center gap-4">
                            <span
                              aria-hidden="true"
                              className={cx('size-8 rounded-full', city.freeThisWeekend > 0 ? 'bg-success' : 'bg-border-strong')}
                            />
                            <span>{weekend(city)}</span>
                          </span>
                        </span>
                      </span>
                    </span>
                    <Icon
                      as={ArrowRight}
                      size={18}
                      className="shrink-0 text-text transition-transform duration-(--duration-fast) ease-out group-hover:translate-x-4"
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <aside data-component="card" className="hidden flex-col gap-16 rounded-lg border border-border bg-surface p-24 desktop:col-span-5 desktop:flex">
            <div data-component="image" className="aspect-4/3 overflow-hidden rounded-md bg-surface-alt">
              <img
                key={featured.id}
                src={featured.photo}
                alt={featured.alt}
                width={1200}
                height={900}
                className="size-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-16">
              <div className="flex items-baseline justify-between gap-12">
                <h3 className="font-heading text-2xl font-medium tracking-display text-text">{featured.name}</h3>
                <span className="font-mono text-sm text-text-muted">{featured.cars} авто</span>
              </div>

              <div className="flex items-center justify-between gap-12 border-t border-border pt-12 text-sm text-text-muted">
                <span className="inline-flex items-center gap-8">
                  <span
                    aria-hidden="true"
                    className={cx('size-8 rounded-full', featured.freeThisWeekend > 0 ? 'bg-success' : 'bg-border-strong')}
                  />
                  <span>{weekend(featured)}</span>
                </span>
                <span className="font-mono text-text">від {formatNumber(featured.fromPrice)} грн / доба</span>
              </div>

              <div>
                <Button variant="secondary" size="sm" onClick={() => onPick(featured.id)}>
                  Показати авто {featured.locative}
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
