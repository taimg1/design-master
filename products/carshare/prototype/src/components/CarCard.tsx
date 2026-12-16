import { Star } from 'lucide-react';
import type { Car } from '../data/cars';
import { formatNumber, formatRating, formatUah, pluralDays } from '../lib/format';
import { cx } from './cx';
import { Icon } from './Icon';

export type CarCardState = 'default' | 'unavailable';

/**
 * Car card after Wander (photo on top in a 12 px frame, name and price on one line, meta line, green line) and Bellroy
 * (a one-line practical spec under it, a small tag on the photo). No border, no box: the photo is the card.
 * Scan path: photo → model and price per day → city and rating → specs → total for the trip.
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
        'group relative flex flex-col gap-16 rounded-md',
        'has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-8 has-[a:focus-visible]:outline-focus',
        forceState === 'focus-visible' && 'outline-2 outline-offset-8 outline-focus',
      )}
    >
      <div data-component="image" className="relative aspect-4/3 overflow-hidden rounded-md bg-surface-alt">
        <img
          src={car.photo}
          alt={car.alt}
          decoding="async"
          width={960}
          height={720}
          className={cx(
            'size-full object-cover transition-transform duration-(--duration-base) ease-out',
            unavailable ? 'grayscale' : 'group-hover:scale-103',
            forceState === 'hover' && 'scale-103',
          )}
        />
        <span data-component="badge" className="absolute top-12 left-12 flex items-center gap-8 rounded-full bg-surface px-12 py-4 text-xs font-medium text-text">
          <span aria-hidden="true" className={cx('size-8 rounded-full', unavailable ? 'bg-border-strong' : 'bg-success')} />
          {unavailable ? 'Зайняте на ці дати' : 'Вільне на ці дати'}
        </span>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-12">
          <h3 className="text-lg">
            <a
              href={`#car-${car.id}`}
              aria-disabled={unavailable || undefined}
              className={cx(
                'underline underline-offset-4 outline-none transition duration-(--duration-fast) ease-out after:absolute after:inset-0',
                forceState === 'hover' ? 'decoration-current' : 'decoration-transparent',
                !unavailable && 'group-hover:decoration-current',
              )}
            >
              {car.model}, {car.year}
            </a>
          </h3>
          <p data-component="price" className={cx('shrink-0 whitespace-nowrap text-sm', unavailable ? 'text-text-muted' : 'text-text')}>
            <span className="font-mono text-base">{formatNumber(car.pricePerDay)}</span> грн / доба
          </p>
        </div>

        <p className="flex flex-wrap items-center gap-x-8 text-sm text-text-muted">
          <span>{car.city}</span>
          <span aria-hidden="true">·</span>
          <span data-component="rating" className="inline-flex items-center gap-4 text-text" aria-label={`Рейтинг ${formatRating(car.rating)} з 5, ${car.reviews} відгуків`}>
            <Icon as={Star} size={12} filled />
            {formatRating(car.rating)} <span className="text-text-muted">({car.reviews})</span>
          </span>
        </p>

        <p className="text-xs text-text-muted">{car.transmission} · {car.fuel.toLowerCase()} · {car.seats} місць</p>

        <p className={cx('pt-8 text-sm', unavailable ? 'text-text-muted' : 'text-success')}>
          {unavailable
            ? `Найближчі вільні дні — з ${car.nextFree ?? '23 грудня'}`
            : `${formatUah(car.pricePerDay * days)} за ${pluralDays(days)}, страховка в ціні`}
        </p>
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
    <div data-component="item-card" data-state="loading" aria-hidden="true" className="pulse flex select-none flex-col gap-16">
      <div data-component="image" className="aspect-4/3 rounded-md bg-surface-alt" />
      <div className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-12">
          <p className="text-lg"><span className={bar}>Volkswagen Golf, 2015</span></p>
          <p className="shrink-0 text-sm"><span className={bar}><span className="font-mono text-base">1 100</span> грн / доба</span></p>
        </div>
        <p className="text-sm"><span className={bar}>Івано-Франківськ · 4,9 (23)</span></p>
        <p className="text-xs"><span className={bar}>Автомат · дизель · 5 місць</span></p>
        <p className="pt-8 text-sm"><span className={bar}>2 200 грн за 2 доби, страховка в ціні</span></p>
      </div>
    </div>
  );
}
