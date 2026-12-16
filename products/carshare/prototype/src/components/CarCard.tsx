import { Star } from 'lucide-react';
import type { Car } from '../data/cars';
import { formatNumber, formatRating, formatUah, pluralDays } from '../lib/format';
import { cx } from './cx';
import { Icon } from './Icon';

export type CarCardState = 'default' | 'unavailable';

/**
 * Wander + Bellroy product card on warm ground (borderless, no cluttered tag pills).
 * Scan path: 4:3 rounded-md photo (with availability signal) -> model & rating -> city, owner & 1-line practical spec -> mono daily price & trip total.
 */
export function CarCard({ car, days, state = 'default', forceState }: {
  car: Car;
  days: number;
  state?: CarCardState;
  forceState?: 'hover' | 'focus-visible';
}) {
  const unavailable = state === 'unavailable';
  const fastReply = Boolean(car.ownerNote && car.ownerNote.includes('10 хв'));

  return (
    <article
      data-component="item-card"
      data-state={forceState ?? state}
      className={cx(
        'group relative flex h-full flex-col gap-12 rounded-md',
        'has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-focus',
        forceState === 'focus-visible' && 'outline-2 outline-offset-4 outline-focus',
      )}
    >
      <div data-component="image" className="relative aspect-4/3 overflow-hidden rounded-md bg-surface-alt">
        <img
          src={car.photo}
          alt={car.alt}
          width={960}
          height={720}
          className={cx(
            'size-full object-cover transition-transform duration-(--duration-base) ease-out',
            !unavailable && 'group-hover:scale-103',
            forceState === 'hover' && 'scale-103',
            unavailable && 'grayscale',
          )}
        />
        {unavailable ? (
          <span data-component="badge" className="absolute top-12 left-12 inline-flex items-center gap-8 rounded-full bg-surface px-12 py-4 text-xs font-medium text-text-muted">
            Зайняте на ці дати
          </span>
        ) : fastReply ? (
          <span data-component="badge" className="absolute top-12 left-12 inline-flex items-center gap-8 rounded-full bg-surface px-12 py-4 text-xs font-medium text-text">
            <span aria-hidden="true" className="size-8 rounded-full bg-success" />
            Вільне зараз
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-12">
        <div className="flex flex-col gap-8">
          <div className="flex items-baseline justify-between gap-12">
            <h3 className="text-lg font-medium text-text">
              <a
                href={`#car-${car.id}`}
                aria-disabled={unavailable || undefined}
                className={cx(
                  'outline-none after:absolute after:inset-0',
                  !unavailable && 'underline-offset-4 group-hover:underline',
                  forceState === 'hover' && 'underline underline-offset-4',
                )}
              >
                {car.model}, {car.year}
              </a>
            </h3>
            <span
              data-component="rating"
              className="inline-flex shrink-0 items-center gap-4 text-sm text-text"
              aria-label={`Рейтинг ${formatRating(car.rating)} з 5, ${car.reviews} відгуків`}
            >
              <Icon as={Star} size={14} filled />
              <span className="font-mono">{formatRating(car.rating)}</span>
              <span className="text-text-muted">({car.reviews})</span>
            </span>
          </div>

          <p className="text-sm text-text-muted">
            {car.city} · {car.owner} · {car.transmission.toLowerCase()} · {car.fuel.toLowerCase()} · {car.seats} місць
          </p>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-8 border-t border-border pt-12">
          <p data-component="price" className={cx('font-mono text-base font-medium whitespace-nowrap', unavailable ? 'text-text-muted' : 'text-text')}>
            {formatNumber(car.pricePerDay)} грн / доба
          </p>
          <p className="font-mono text-xs text-text-muted whitespace-nowrap">
            {formatUah(car.pricePerDay * days)} за {pluralDays(days)}
          </p>
        </div>
      </div>
    </article>
  );
}

/** Loading skeleton with the exact borderless card geometry (pure blocks, no transparent text nodes). */
export function CarCardSkeleton() {
  return (
    <div data-component="item-card" data-state="loading" aria-hidden="true" className="flex h-full select-none flex-col gap-12">
      <div data-component="image" className="aspect-4/3 rounded-md bg-surface-alt" />
      <div className="flex flex-1 flex-col justify-between gap-12">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between gap-12">
            <div className="h-24 w-3/5 rounded-sm bg-surface-alt" />
            <div className="h-16 w-1/5 rounded-sm bg-surface-alt" />
          </div>
          <div className="h-16 w-4/5 rounded-sm bg-surface-alt" />
        </div>
        <div className="flex items-center justify-between gap-8 border-t border-border pt-12">
          <div className="h-24 w-2/5 rounded-sm bg-surface-alt" />
          <div className="h-16 w-1/3 rounded-sm bg-surface-alt" />
        </div>
      </div>
    </div>
  );
}
