import { ArrowRight, ArrowUpDown, CarFront, ChevronDown } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button, ButtonLink } from '../components/Button';
import { CarCard, CarCardSkeleton } from '../components/CarCard';
import { cx } from '../components/cx';
import { Icon } from '../components/Icon';
import { CARS, type Car } from '../data/cars';
import { TOTAL_CARS, cityById } from '../data/cities';
import { formatRange, pluralDays } from '../lib/format';

export type CatalogStatus = 'ready' | 'loading' | 'empty';
export type Sort = 'price-asc' | 'price-desc' | 'rating';
export type CategoryTab = 'all' | 'auto' | 'manual' | 'wagon';

const SORTS: Array<{ id: Sort; label: string }> = [
  { id: 'price-asc', label: 'Спочатку дешевші' },
  { id: 'price-desc', label: 'Спочатку дорожчі' },
  { id: 'rating', label: 'За рейтингом' },
];

export const CATEGORY_TABS: Array<{ id: CategoryTab; label: string; match: (c: Car) => boolean }> = [
  { id: 'all', label: 'Усі авто', match: () => true },
  { id: 'auto', label: 'Автомат', match: c => c.transmission === 'Автомат' },
  { id: 'manual', label: 'Механіка', match: c => c.transmission === 'Механіка' },
  { id: 'wagon', label: 'Універсал / 4×4', match: c => c.model.includes('Variant') || c.fuel.includes('4×4') },
];

/** Sort control of the catalog: pill select with leading sort icon and trailing chevron. */
export function SortSelect({ value, onChange, disabled, force, label = 'Сортування' }: {
  value: Sort;
  onChange: (s: Sort) => void;
  disabled?: boolean;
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
        className="cursor-pointer appearance-none rounded-full border border-border-strong bg-surface py-12 pr-40 pl-40 text-sm text-text transition-colors duration-(--duration-fast) ease-out hover:bg-surface-alt disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-alt disabled:text-text-muted"
      >
        {SORTS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
      </select>
      <Icon as={ChevronDown} size={16} className="pointer-events-none absolute right-16 text-text-muted" />
    </label>
  );
}

/** Bellroy-inspired category tab switcher above the car grid. */
export function CategoryTabs({
  value,
  onChange,
  disabled,
  force,
}: {
  value: CategoryTab;
  onChange: (t: CategoryTab) => void;
  disabled?: boolean;
  force?: Partial<Record<CategoryTab, string>>;
}) {
  return (
    <div data-component="tabs" role="tablist" aria-label="Фільтр за типом авто" className="flex flex-wrap items-center gap-8">
      {CATEGORY_TABS.map(tab => {
        const selected = value === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            disabled={disabled}
            data-force={force?.[tab.id]}
            onClick={() => onChange(tab.id)}
            className={cx(
              'cursor-pointer rounded-full border px-16 py-12 text-sm font-medium transition-colors duration-(--duration-fast) ease-out tablet:py-8',
              selected
                ? 'border-transparent bg-surface-inverse text-text-inverse'
                : 'border-border bg-surface text-text hover:border-border-strong hover:bg-surface-alt',
              'disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-alt disabled:text-text-muted',
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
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
  const [tab, setTab] = useState<CategoryTab>('all');
  const days = Math.max(1, Math.round((to.getTime() - from.getTime()) / 86_400_000));
  const city = cityById(cityId);
  const dates = formatRange(from, to);

  const cars = useMemo(() => {
    const matcher = CATEGORY_TABS.find(t => t.id === tab)?.match ?? (() => true);
    return CARS.filter(matcher).sort((a, b) =>
      sort === 'price-asc' ? a.pricePerDay - b.pricePerDay : sort === 'price-desc' ? b.pricePerDay - a.pricePerDay : b.rating - a.rating,
    );
  }, [sort, tab]);

  return (
    <section id="cars" data-section="catalog-grid" className="border-t border-border px-16 py-80 tablet:px-40 desktop:py-96">
      <div className="mx-auto flex max-w-page flex-col gap-32">
        <header className="flex flex-col gap-16 tablet:flex-row tablet:items-end tablet:justify-between">
          <div className="flex max-w-text flex-col gap-12">
            <h2 className="font-heading text-2xl font-medium tracking-display text-text desktop:text-3xl">
              Поруч із вами на <span className="whitespace-nowrap">{dates}</span>
            </h2>
            <p className="text-base text-text-muted" aria-live="polite">
              {status === 'loading' && `Шукаємо вільні авто ${city.locative}…`}
              {status === 'ready' && `Найближчі до міста ${city.name} — від перевірених власників. Ціна за ${pluralDays(days)} вже з КАСКО та підтримкою.`}
              {status === 'empty' && `${city.name}: усі авто на ці дати вже заброньовані.`}
            </p>
          </div>
          <a
            href="#all-cars"
            data-component="link"
            className="group inline-flex shrink-0 items-center gap-8 rounded-sm py-12 text-base font-medium text-text"
          >
            <span>Усі {TOTAL_CARS} авто</span>
            <Icon as={ArrowRight} size={18} className="transition-transform duration-(--duration-fast) ease-out group-hover:translate-x-4" />
          </a>
        </header>

        <div className="flex flex-col gap-16 tablet:flex-row tablet:items-center tablet:justify-between">
          <CategoryTabs value={tab} onChange={setTab} disabled={status !== 'ready'} />
          <SortSelect value={sort} onChange={setSort} disabled={status !== 'ready'} />
        </div>

        {status === 'empty' ? (
          <div data-component="card" data-state="empty" className="flex flex-col items-start gap-16 rounded-lg border border-border bg-surface p-24 tablet:p-40">
            <Icon as={CarFront} size={32} className="text-text-muted" />
            <h3 className="font-heading text-xl font-medium tracking-display text-text">
              Немає авто на ці дати {city.locative}
            </h3>
            <p className="max-w-text text-base text-text-muted">
              Усі {city.cars} авто міста зайняті на {dates}. Найчастіше щось звільняється за день-два, або подивіться в Луцьку — це 70 км.
            </p>
            <div className="flex flex-wrap gap-12">
              <Button variant="secondary" onClick={() => onShowNeighbour('lutsk')}>Показати авто в Луцьку</Button>
              <Button variant="ghost" onClick={onChangeDates}>Змінити дати</Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-24 gap-y-40 tablet:grid-cols-2 desktop:grid-cols-3" aria-busy={status === 'loading'}>
            {status === 'loading'
              ? CARS.map(c => <CarCardSkeleton key={c.id} />)
              : cars.map(c => <CarCard key={c.id} car={c} days={days} />)}
          </div>
        )}

        {status !== 'empty' && (
          <div className="flex justify-center pt-8">
            <ButtonLink href="#all-cars" variant="ghost">Показати всі {TOTAL_CARS} авто</ButtonLink>
          </div>
        )}
      </div>
    </section>
  );
}
