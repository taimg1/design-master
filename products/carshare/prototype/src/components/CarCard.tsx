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

/**
 * Loading skeleton with the card's geometry, so the grid does not jump when results arrive. Each bar is placeholder
 * text in the card's own type styles, painted over and made transparent: line heights and wrapping match the card.
 */
export function CarCardSkeleton() {
  const bar = 'rounded-sm bg-surface-alt text-transparent box-decoration-clone';
  return (
    <div data-component="item-card" data-state="loading" aria-hidden="true" className="flex select-none flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <div data-component="image" className="aspect-4/3 bg-surface-alt" />
      <div className="flex flex-1 flex-col justify-between gap-16 p-24">
        <div className="flex flex-col gap-12">
          <div className="flex items-baseline justify-between gap-12">
            <p className="text-xl"><span className={bar}>Volkswagen Golf Variant, 2020</span></p>
            <span className="shrink-0 text-sm"><span className={bar}>4,9 (00)</span></span>
          </div>
          <p className="text-sm"><span className={bar}>Івано-Франківськ · Андрій</span></p>
          <div className="flex flex-wrap gap-8">
            {['Автомат', 'Дизель', '5 місць'].map(t => (
              <span key={t} className="rounded-full bg-surface-alt px-12 py-4 text-xs text-transparent">{t}</span>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-12 gap-y-4 border-t border-border pt-16">
          <p className="text-base"><span className={bar}><span className="font-mono text-lg">1 100</span> грн / доба</span></p>
          <p className="text-sm"><span className={bar}>2 200 грн за 2 доби</span></p>
        </div>
      </div>
    </div>
  );
}
