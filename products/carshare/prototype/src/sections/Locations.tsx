import { ArrowRight, ChevronRight } from 'lucide-react';
import { cx } from '../components/cx';
import { Icon } from '../components/Icon';
import { CITIES, TOTAL_CARS, type City } from '../data/cities';
import { formatNumber } from '../lib/format';

const weekend = (city: City) => city.freeThisWeekend > 0 ? `${city.freeThisWeekend} вільні на вихідні` : 'Усі зайняті на вихідні';

function CityTile({ city, wide, onPick }: { city: City; wide?: boolean; onPick: (id: string) => void }) {
  return (
    <li className={cx(wide && 'tablet:col-span-2')}>
      <a
        href="#cars"
        data-component="card"
        onClick={e => { e.preventDefault(); onPick(city.id); }}
        className="group flex h-full items-center gap-16 rounded-md py-12 focus-visible:outline-offset-8 tablet:flex-col tablet:items-stretch tablet:py-0"
      >
        <span data-component="image" className={cx(
          'relative size-64 shrink-0 overflow-hidden rounded-sm bg-surface-alt tablet:size-auto tablet:rounded-lg',
          // Tablet: the wide tile spans both columns at 8:3, about as tall as the 4:3 tiles under it.
          // Desktop: its photo fills whatever height the row's 4:3 tiles give it, so all photos in a row end on one line.
          wide ? 'tablet:aspect-8/3 desktop:aspect-auto desktop:flex-1' : 'tablet:aspect-4/3',
        )}>
          <img src={city.photo} alt={city.alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
          <span data-component="tag" className={cx(
            'absolute top-16 left-16 hidden rounded-full px-12 py-4 text-xs tablet:inline',
            city.freeThisWeekend > 0 ? 'bg-surface text-text' : 'bg-surface-alt text-text-muted',
          )}>
            {weekend(city)}
          </span>
        </span>
        <span className="flex flex-1 items-center justify-between gap-12 tablet:flex-none">
          <span className="flex flex-col gap-4">
            <span className="font-heading text-xl font-medium underline-offset-4 group-hover:underline">{city.name}</span>
            <span className="text-sm text-text-muted">
              {city.cars} авто · від {formatNumber(city.fromPrice)} грн / доба
            </span>
            {/* Phones have no photo pill: weekend availability goes in the row itself. */}
            <span className={cx('text-sm tablet:hidden', city.freeThisWeekend > 0 ? 'text-text' : 'text-text-muted')}>
              {weekend(city)}
            </span>
          </span>
          <Icon as={ChevronRight} className="shrink-0 tablet:hidden" />
        </span>
      </a>
    </li>
  );
}

export function Locations({ onPick }: { onPick: (cityId: string) => void }) {
  const [first, ...rest] = CITIES;
  return (
    <section id="locations" data-section="locations" className="px-24 py-64 tablet:px-40 tablet:py-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex flex-col gap-24 tablet:flex-row tablet:items-end tablet:justify-between">
          <div className="flex max-w-text flex-col gap-12">
            <h2 className="tracking-display text-2xl tablet:text-3xl">Сім міст заходу — {TOTAL_CARS} авто</h2>
            <p className="text-text-muted tablet:text-lg">
              Міста — від найбільшого вибору до найменшого. Забрати авто можна в місті або домовитися з власником про доставку до 30 км.
            </p>
          </div>
          <a href="#map" data-component="link" className="inline-flex shrink-0 items-center gap-8 rounded-sm py-12 font-semibold underline underline-offset-4 hover:text-accent-hover active:text-text-muted">
            Усі авто на карті <Icon as={ArrowRight} size={18} />
          </a>
        </header>

        <ul className="grid grid-cols-1 divide-y divide-border tablet:grid-cols-2 tablet:gap-x-24 tablet:gap-y-40 tablet:divide-y-0 desktop:grid-cols-4">
          <CityTile city={first} wide onPick={onPick} />
          {rest.map(c => <CityTile key={c.id} city={c} onPick={onPick} />)}
        </ul>
      </div>
    </section>
  );
}
