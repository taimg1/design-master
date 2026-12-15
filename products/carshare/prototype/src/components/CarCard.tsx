import { Star } from 'lucide-react';
import type { Car } from '../data/cars';
import { formatNumber, formatRating, formatUah, pluralDays } from '../lib/format';
import { cx } from './cx';
import { Icon } from './Icon';

export type CarCardState = 'default' | 'unavailable';

/** Mono caps for the quiet data lines of the card: the place eyebrow and the spec chips (after Pullthrough). */
const MONO_CAPS = 'font-mono text-xs uppercase tracking-caps';

/**
 * Scan path: photo → city, year and rating → model → owner → specs → price per day and the trip total.
 * After Pullthrough (mono eyebrow, serif title, outlined mono spec chips, price footer under a hairline) and Wrenfold
 * (a lower 3:2 photo, one quiet spec line, the title carrying the card).
 */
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
        'group relative flex h-full flex-col overflow-hidden rounded-lg border bg-surface',
        'transition-colors duration-(--duration-base) ease-out',
        unavailable ? 'border-border' : 'border-border hover:border-text-muted',
        'has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-focus',
        forceState === 'hover' && 'border-text-muted',
        forceState === 'focus-visible' && 'outline-2 outline-offset-2 outline-focus',
      )}
    >
      <div data-component="image" className="relative aspect-3/2 overflow-hidden bg-surface-alt">
        <img
          src={car.photo}
          alt={car.alt}
          loading="lazy"
          width={960}
          height={640}
          className={cx('size-full object-cover', unavailable && 'grayscale')}
        />
        {unavailable && (
          <span data-component="badge" className="absolute top-16 left-16 rounded-full bg-surface px-12 py-4 text-xs font-semibold text-text">
            Зайняте на ці дати
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-24 p-24">
        <div className="flex flex-col gap-24">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between gap-12">
            <p className={cx(MONO_CAPS, 'text-text-muted')}>{car.city} · {car.year}</p>
            <span data-component="rating" className="flex shrink-0 items-center gap-4 text-sm" aria-label={`Рейтинг ${formatRating(car.rating)} з 5, ${car.reviews} відгуків`}>
              <Icon as={Star} size={14} filled />
              {formatRating(car.rating)} <span className="text-text-muted">({car.reviews})</span>
            </span>
          </div>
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
              {car.model}
            </a>
          </h3>
          <p className="text-sm text-text-muted">
            Власник {car.owner}{car.ownerNote && <>, <span className="whitespace-nowrap">{car.ownerNote}</span></>}
          </p>
        </div>

        <ul className="flex flex-wrap gap-8" aria-label="Характеристики">
          {[car.transmission, car.fuel, `${car.seats} місць`].map(spec => (
            <li key={spec} data-component="tag" className={cx(MONO_CAPS, 'rounded-full border border-border px-12 py-4 text-text')}>{spec}</li>
          ))}
        </ul>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-x-12 gap-y-4 border-t border-border pt-16">
          <p data-component="price" className="whitespace-nowrap text-sm text-text-muted">
            <strong className={cx('font-heading text-xl font-medium tabular-nums', unavailable ? 'text-text-muted' : 'text-text')}>{formatNumber(car.pricePerDay)}</strong> грн / доба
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
    <div data-component="item-card" data-state="loading" aria-hidden="true" className="flex h-full select-none flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <div data-component="image" className="aspect-3/2 bg-surface-alt" />
      <div className="flex flex-1 flex-col justify-between gap-24 p-24">
        <div className="flex flex-col gap-24">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between gap-12">
            <p className={MONO_CAPS}><span className={bar}>Івано-Франківськ · 2012</span></p>
            <span className="shrink-0 text-sm"><span className={bar}>4,9 (00)</span></span>
          </div>
          <p className="font-heading text-xl"><span className={bar}>Volkswagen Golf</span></p>
          <p className="text-sm"><span className={bar}>Власник Андрій, відповідає за годину</span></p>
        </div>
        <div className="flex flex-wrap gap-8">
          {['Автомат', 'Дизель', '5 місць'].map(t => (
            <span key={t} className={cx(MONO_CAPS, 'rounded-full border border-surface-alt bg-surface-alt px-12 py-4 text-transparent')}>{t}</span>
          ))}
        </div>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-12 gap-y-4 border-t border-border pt-16">
          <p className="text-sm"><span className={bar}><span className="font-heading text-xl">1 100</span> грн / доба</span></p>
          <p className="text-sm"><span className={bar}>2 200 грн за 2 доби</span></p>
        </div>
      </div>
    </div>
  );
}
