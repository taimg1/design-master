import { ArrowUpDown, CarFront, ChevronDown } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button, ButtonLink } from '../components/Button';
import { CarCard, CarCardSkeleton } from '../components/CarCard';
import { Icon } from '../components/Icon';
import { CARS } from '../data/cars';
import { TOTAL_CARS, cityById } from '../data/cities';
import { formatRange, pluralDays } from '../lib/format';

export type CatalogStatus = 'ready' | 'loading' | 'empty';
export type Sort = 'price-asc' | 'price-desc' | 'rating';

const SORTS: Array<{ id: Sort; label: string }> = [
  { id: 'price-asc', label: 'Спочатку дешевші' },
  { id: 'price-desc', label: 'Спочатку дорожчі' },
  { id: 'rating', label: 'За рейтингом' },
];

/** Sort control of the catalog: leading sort icon, trailing chevron, the same affordance as every select. */
export function SortSelect({ value, onChange, disabled, force, label = 'Сортування' }: {
  value: Sort;
  onChange: (s: Sort) => void;
  disabled?: boolean;
  /** states.html only: forced pseudo-state. */
  force?: string;
  label?: string;
}) {
  return (
    <label className="relative flex shrink-0 items-center self-start tablet:self-auto">
      <Icon as={ArrowUpDown} size={16} className="pointer-events-none absolute left-16 text-text-muted" />
      <select
        data-component="select"
        data-force={force}
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={e => onChange(e.target.value as Sort)}
        className="cursor-pointer appearance-none rounded-full border border-border bg-surface py-12 pr-40 pl-40 text-sm text-text transition-colors duration-(--duration-base) ease-out hover:border-text-muted disabled:cursor-not-allowed disabled:bg-surface-alt disabled:text-text-muted"
      >
        {SORTS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
      </select>
      {/* The same trailing chevron as the search bar's select: one affordance for every select. */}
      <Icon as={ChevronDown} size={16} className="pointer-events-none absolute right-16 text-text-muted" />
    </label>
  );
}

export function CatalogGrid({ status, cityId, from, to, onShowNeighbour, onChangeDates }: {
  status: CatalogStatus;
  cityId: string;
  from: Date;
  to: Date;
  onShowNeighbour: (cityId: string) => void;
  onChangeDates: () => void;
}) {
  const [sort, setSort] = useState<Sort>('price-asc');
  const days = Math.max(1, Math.round((to.getTime() - from.getTime()) / 86_400_000));
  const city = cityById(cityId);
  const dates = formatRange(from, to);

  const cars = useMemo(() => [...CARS].sort((a, b) =>
    sort === 'price-asc' ? a.pricePerDay - b.pricePerDay : sort === 'price-desc' ? b.pricePerDay - a.pricePerDay : b.rating - a.rating,
  ), [sort]);

  return (
    <section id="cars" data-section="catalog-grid" className="bg-surface-alt px-24 py-64 tablet:px-40 tablet:py-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex flex-col gap-24 tablet:flex-row tablet:items-end tablet:justify-between">
          <div className="flex max-w-text flex-col gap-12">
            <h2 className="tracking-display text-2xl tablet:text-3xl">Авто поруч на <span className="whitespace-nowrap">{dates}</span></h2>
            <p className="text-text-muted" aria-live="polite">
              {status === 'loading' && `Шукаємо вільні авто ${city.locative}…`}
              {status === 'ready' && `Найближчі до міста ${city.name} — від перевірених власників, з фото справжньої машини й відгуками. Ціна за ${pluralDays(days)} вже зі страховкою.`}
              {status === 'empty' && `${city.name}: усі авто на ці дати вже заброньовані.`}
            </p>
          </div>
          <SortSelect value={sort} onChange={setSort} disabled={status !== 'ready'} />
        </header>

        {status === 'empty' ? (
          <div data-component="card" data-state="empty" className="flex flex-col items-start gap-16 rounded-lg border border-border bg-surface p-24 tablet:p-40">
            <Icon as={CarFront} size={32} className="text-text-muted" />
            <h3 className="text-xl">Немає авто на ці дати {city.locative}</h3>
            <p className="max-w-text text-text-muted">
              Усі {city.cars} авто міста зайняті на {dates}. Найчастіше щось звільняється за день-два, або подивіться в Луцьку — це 70 км.
            </p>
            <div className="flex flex-wrap gap-12">
              <Button variant="secondary" onClick={() => onShowNeighbour('lutsk')}>Показати авто в Луцьку</Button>
              <Button variant="ghost" onClick={onChangeDates}>Змінити дати</Button>
            </div>
          </div>
        ) : (
          /* Mobile: a swipe row with the next card peeking (after Wrenfold); tablet and up: the grid. */
          <ul
            aria-label="Авто на ці дати"
            aria-busy={status === 'loading'}
            className="-mx-24 -my-8 flex snap-x snap-mandatory scroll-px-24 gap-16 overflow-x-auto px-24 py-8 tablet:m-0 tablet:grid tablet:grid-cols-2 tablet:gap-24 tablet:overflow-visible tablet:p-0 desktop:grid-cols-3"
          >
            {cars.map(c => (
              <li key={c.id} className="w-4/5 shrink-0 snap-start tablet:w-auto">
                {status === 'loading' ? <CarCardSkeleton /> : <CarCard car={c} days={days} />}
              </li>
            ))}
          </ul>
        )}

        <div className="flex justify-center">
          <ButtonLink href="#all-cars" variant="secondary">Показати всі {TOTAL_CARS} авто</ButtonLink>
        </div>
      </div>
    </section>
  );
}
