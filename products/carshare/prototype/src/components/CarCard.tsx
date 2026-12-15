import { Star } from 'lucide-react';
import type { Car } from '../data/cars';
import { formatNumber, formatRating, formatUah, pluralDays } from '../lib/format';
import { cx } from './cx';
import { Icon } from './Icon';

export type CarCardState = 'default' | 'unavailable';

/** Scan path: photo → model and rating → city and owner → specs → price per day and the trip total. */
export function CarCard({ car, days, state = 'default', forceState }: {
  car: Car;
  days: number;
  state?: CarCardState;
  /** states.html only: render hover / focus-visible without interaction. */
  forceState?: 'hover' | 'focus-visible';
}) {
  const unavailable = state === 'unavailable';
  return (
    <article
      data-component="item-card"
      data-state={forceState ?? state}
      className={cx(
        'group relative flex flex-col overflow-hidden rounded-lg border bg-surface',
        'transition-colors duration-(--duration-base) ease-out',
        unavailable ? 'border-border' : 'border-border hover:border-text-muted',
        'has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-focus',
        forceState === 'hover' && 'border-text-muted',
        forceState === 'focus-visible' && 'outline-2 outline-offset-2 outline-focus',
      )}
    >
      <div data-component="image" className="relative aspect-4/3 overflow-hidden bg-surface-alt">
        <img
          src={car.photo}
          alt={car.alt}
          loading="lazy"
          width={960}
          height={720}
          className={cx('size-full object-cover', unavailable && 'grayscale')}
        />
        {unavailable && (
          <span data-component="badge" className="absolute top-16 left-16 rounded-full bg-surface px-12 py-4 text-xs font-semibold text-text">
            Зайняте на ці дати
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-16 p-24">
        <div className="flex flex-col gap-12">
        <div className="flex items-baseline justify-between gap-12">
          <h3 className="text-xl">
            <a
              href={`#car-${car.id}`}
              aria-disabled={unavailable || undefined}
              className={cx(
                'outline-none after:absolute after:inset-0',
                !unavailable && 'group-hover:underline underline-offset-4',
                forceState === 'hover' && 'underline',
              )}
            >
              {car.model}, {car.year}
            </a>
          </h3>
          <span data-component="rating" className="flex shrink-0 items-center gap-4 text-sm" aria-label={`Рейтинг ${formatRating(car.rating)} з 5, ${car.reviews} відгуків`}>
            <Icon as={Star} size={14} filled />
            {formatRating(car.rating)} <span className="text-text-muted">({car.reviews})</span>
          </span>
        </div>

        <p className="text-sm text-text-muted">
          {car.city} · {car.owner}{car.ownerNote ? `, ${car.ownerNote}` : ''}
        </p>

        <ul className="flex flex-wrap gap-8" aria-label="Характеристики">
          {[car.transmission, car.fuel, `${car.seats} місць`].map(spec => (
            <li key={spec} data-component="tag" className="rounded-full bg-surface-alt px-12 py-4 text-xs">{spec}</li>
          ))}
        </ul>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-x-12 gap-y-4 border-t border-border pt-16">
          <p data-component="price" className={cx('whitespace-nowrap text-base', unavailable && 'text-text-muted')}>
            <strong className="font-mono text-lg font-medium">{formatNumber(car.pricePerDay)}</strong> грн / доба
          </p>
          <p className="whitespace-nowrap text-sm text-text-muted">
            {formatUah(car.pricePerDay * days)} за {pluralDays(days)}
          </p>
        </div>
      </div>
    </article>
  );
}

/** Loading skeleton with the card's exact geometry, so the grid does not jump when results arrive. */
export function CarCardSkeleton() {
  return (
    <div data-component="item-card" data-state="loading" aria-hidden="true" className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <div data-component="image" className="aspect-4/3 bg-surface-alt" />
      <div className="flex flex-1 flex-col justify-between gap-16 p-24">
        <div className="flex flex-col gap-12">
        <div className="flex items-center justify-between gap-12">
          <span className="h-24 w-2/3 rounded-sm bg-surface-alt" />
          <span className="h-16 w-1/6 rounded-sm bg-surface-alt" />
        </div>
        <span className="h-16 w-1/2 rounded-sm bg-surface-alt" />
        <div className="flex gap-8">
          <span className="h-24 w-1/5 rounded-full bg-surface-alt" />
          <span className="h-24 w-1/5 rounded-full bg-surface-alt" />
          <span className="h-24 w-1/5 rounded-full bg-surface-alt" />
        </div>
        </div>
        <div className="flex justify-between gap-12 border-t border-border pt-16">
          <span className="h-24 w-1/3 rounded-sm bg-surface-alt" />
          <span className="h-16 w-1/4 rounded-sm bg-surface-alt" />
        </div>
      </div>
    </div>
  );
}
