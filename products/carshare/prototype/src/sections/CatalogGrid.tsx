import { ArrowUpDown, CarFront, ChevronDown } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ArrowLink, Button } from '../components/Button';
import { CarCard, CarCardSkeleton } from '../components/CarCard';
import { cx } from '../components/cx';
import { Icon } from '../components/Icon';
import { CARS, type Car } from '../data/cars';
import { TOTAL_CARS, cityById } from '../data/cities';
import { formatRange, pluralDays } from '../lib/format';
import { stagger } from '../lib/motion';

export type CatalogStatus = 'ready' | 'loading' | 'empty';
export type Sort = 'price-asc' | 'price-desc' | 'rating';
type Kind = 'all' | Car['kind'];

const SORTS: Array<{ id: Sort; label: string }> = [
  { id: 'price-asc', label: 'Спочатку дешевші' },
  { id: 'price-desc', label: 'Спочатку дорожчі' },
  { id: 'rating', label: 'За рейтингом' },
];

const KINDS: Array<{ id: Kind; label: string }> = [
  { id: 'all', label: 'Усі' },
  { id: 'hatch', label: 'Седани й хетчбеки' },
  { id: 'wagon', label: 'Універсали' },
  { id: 'suv', label: 'Позашляховики' },
];

/** Sort control: a pill like the buttons, leading sort icon, trailing chevron. */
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
        className="cursor-pointer appearance-none rounded-full border border-border-strong bg-transparent py-12 pr-40 pl-40 text-sm text-text transition-colors duration-(--duration-fast) ease-out hover:bg-surface-alt disabled:cursor-not-allowed disabled:border-surface-alt disabled:bg-surface-alt disabled:text-text-muted"
      >
        {SORTS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
      </select>
      <Icon as={ChevronDown} size={16} className="pointer-events-none absolute right-16 text-text-muted" />
    </label>
  );
}

/** Bellroy's tab switcher over the rail: car classes as pills, the selected one ink. */
export function KindTabs({ value, onChange, disabled, counts, force }: {
  value: Kind;
  onChange: (k: Kind) => void;
  disabled?: boolean;
  counts: Record<Kind, number>;
  /** states.html only: forced pseudo-state per tab id. */
  force?: Partial<Record<Kind, string>>;
}) {
  return (
    <div
      role="tablist"
      aria-label="Клас авто"
      data-component="tabs"
      // A scrollable row on phones: padded 8 px each way so focus rings are not clipped; focusable while its tabs are
      // disabled, so it can still be scrolled from the keyboard.
      tabIndex={disabled ? 0 : undefined}
      className="-mx-16 -my-8 flex gap-8 overflow-x-auto px-16 py-8 tablet:m-0 tablet:flex-wrap tablet:overflow-visible tablet:p-0"
    >
      {KINDS.map(k => {
        const selected = value === k.id;
        return (
          <button
            key={k.id}
            type="button"
            role="tab"
            aria-selected={selected}
            disabled={disabled}
            data-force={force?.[k.id]}
            onClick={() => onChange(k.id)}
            className={cx(
              'inline-flex shrink-0 cursor-pointer items-center gap-8 rounded-full border px-16 py-12 text-sm whitespace-nowrap',
              'transition duration-(--duration-fast) ease-out not-disabled:active:scale-97 disabled:cursor-not-allowed',
              selected
                ? 'border-surface-inverse bg-surface-inverse text-text-inverse disabled:border-surface-alt disabled:bg-surface-alt disabled:text-text-muted'
                : 'border-border text-text not-disabled:hover:border-border-strong not-disabled:hover:bg-surface-alt disabled:text-text-muted',
            )}
          >
            {k.label}
            <span className={cx('font-mono text-xs', selected && !disabled ? 'text-text-inverse-muted' : 'text-text-muted')}>{counts[k.id]}</span>
          </button>
        );
      })}
    </div>
  );
}

export function CatalogEmpty({ cityId, from, to, onShowNeighbour, onChangeDates }: {
  cityId: string; from: Date; to: Date; onShowNeighbour: (cityId: string) => void; onChangeDates: () => void;
}) {
  const city = cityById(cityId);
  return (
    <div data-component="card" data-state="empty" className="flex flex-col items-start gap-16 rounded-lg bg-surface-alt p-24 tablet:p-40">
      <Icon as={CarFront} size={32} className="text-text-muted" />
      <h3 className="text-xl">Немає авто на ці дати {city.locative}</h3>
      <p className="max-w-text text-text-muted">
        Усі {city.cars} авто міста зайняті на {formatRange(from, to)}. Найчастіше щось звільняється за день-два, або подивіться в Луцьку — це 70 км.
      </p>
      <div className="flex flex-wrap gap-12 pt-8">
        <Button variant="secondary" onClick={() => onShowNeighbour('lutsk')}>Показати авто в Луцьку</Button>
        <Button variant="ghost" onClick={onChangeDates}>Змінити дати</Button>
      </div>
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
  const [kind, setKind] = useState<Kind>('all');
  const days = Math.max(1, Math.round((to.getTime() - from.getTime()) / 86_400_000));
  const city = cityById(cityId);
  const dates = formatRange(from, to);

  const counts = useMemo(() => {
    const c = { all: CARS.length, hatch: 0, wagon: 0, suv: 0 } as Record<Kind, number>;
    for (const car of CARS) c[car.kind]++;
    return c;
  }, []);

  const cars = useMemo(() => CARS
    .filter(c => kind === 'all' || c.kind === kind)
    .sort((a, b) => sort === 'price-asc' ? a.pricePerDay - b.pricePerDay : sort === 'price-desc' ? b.pricePerDay - a.pricePerDay : b.rating - a.rating),
  [sort, kind]);

  return (
    <section id="cars" data-section="catalog-grid" data-reveal className="px-16 pt-80 tablet:px-40 tablet:pt-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex flex-col gap-16 tablet:flex-row tablet:items-end tablet:justify-between">
          <div className="flex max-w-text flex-col gap-12">
            <h2 className="rv tracking-display text-2xl tablet:text-3xl">Поруч із вами на <span className="whitespace-nowrap">{dates}</span></h2>
            <p className="rv text-text-muted" style={stagger(1)} aria-live="polite">
              {status === 'loading' && `Шукаємо вільні авто ${city.locative}…`}
              {status === 'ready' && `${city.name} і поруч. Ціна за добу; за ${pluralDays(days)} — вже зі страховкою.`}
              {status === 'empty' && `${city.name}: усі авто на ці дати вже заброньовані.`}
            </p>
          </div>
          <ArrowLink href="#all-cars" className="rv shrink-0 self-start tablet:self-auto">Усі {TOTAL_CARS} авто</ArrowLink>
        </header>

        {status === 'empty' ? (
          <CatalogEmpty cityId={cityId} from={from} to={to} onShowNeighbour={onShowNeighbour} onChangeDates={onChangeDates} />
        ) : (
          <>
            <div className="flex flex-col gap-16 tablet:flex-row tablet:items-center tablet:justify-between">
              <KindTabs value={kind} onChange={setKind} counts={counts} disabled={status !== 'ready'} />
              <SortSelect value={sort} onChange={setSort} disabled={status !== 'ready'} />
            </div>
            <div className="grid grid-cols-1 gap-x-24 gap-y-40 tablet:grid-cols-2 desktop:grid-cols-3 desktop:gap-y-56" aria-busy={status === 'loading'}>
              {status === 'loading'
                ? cars.map(c => <CarCardSkeleton key={c.id} />)
                : cars.map(c => <CarCard key={c.id} car={c} days={days} />)}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
