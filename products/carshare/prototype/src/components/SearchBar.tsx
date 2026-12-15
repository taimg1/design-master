import * as Popover from '@radix-ui/react-popover';
import { CalendarDays, ChevronDown, Search } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { CITIES } from '../data/cities';
import { TODAY, daysBetween, formatRange, pluralDays, sameDay } from '../lib/format';
import { Button } from './Button';
import { cx } from './cx';
import { DateRangeCalendar, type Range } from './DateRangeCalendar';
import { Icon } from './Icon';

export type SearchValue = { city: string; from: Date; to: Date };

export function validateRange(r: Range): string | null {
  if (!r.from) return 'Оберіть дату, коли заберете авто';
  if (r.from < TODAY && !sameDay(r.from, TODAY)) return 'Ця дата вже минула — оберіть сьогодні або пізніше';
  if (!r.to) return 'Оберіть дату повернення';
  return null;
}

/**
 * Hero search: city, dates, one primary action. A pill on tablet and up, a stacked card on phones.
 * States: empty (no dates), filled, error (missing or past dates), date picker open, submitting.
 */
export function SearchBar({ initial, onSearch, submitting, forceOpen, forceError, idPrefix }: {
  initial: { city: string; range: Range };
  onSearch: (v: SearchValue) => void;
  submitting?: boolean;
  /** states.html only. */
  forceOpen?: boolean;
  forceError?: string;
  idPrefix?: string;
}) {
  const uid = useId();
  const id = idPrefix ?? uid;
  const [city, setCity] = useState(initial.city);
  const [range, setRange] = useState<Range>(initial.range);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const shownError = forceError ?? error;
  const days = range.from && range.to ? daysBetween(range.from, range.to) : 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const problem = validateRange(range);
    setError(problem);
    if (problem) { setOpen(true); return; }
    onSearch({ city, from: range.from!, to: range.to! });
  };

  return (
    <div className="flex w-full max-w-text flex-col gap-8">
      <form
        data-component="search-bar"
        role="search"
        aria-label="Пошук авто"
        noValidate
        onSubmit={submit}
        className="flex flex-col gap-12 rounded-lg bg-surface p-16 text-text tablet:flex-row tablet:items-center tablet:gap-16 tablet:rounded-full tablet:py-8 tablet:pr-8 tablet:pl-32"
      >
        <label className="relative flex flex-1 flex-col py-4">
          <span className="text-xs text-text-muted">Місто</span>
          <select
            data-component="select"
            value={city}
            onChange={e => setCity(e.target.value)}
            className="w-full cursor-pointer appearance-none rounded-sm bg-transparent pr-24 text-base text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            {CITIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <Icon as={ChevronDown} size={16} className="pointer-events-none absolute right-0 bottom-8 text-text-muted" />
        </label>

        <Popover.Root open={forceOpen ?? open} onOpenChange={setOpen}>
          <Popover.Trigger asChild>
            <button
              type="button"
              data-component="date-picker"
              aria-invalid={Boolean(shownError) || undefined}
              aria-describedby={shownError ? `${id}-dates-error` : undefined}
              className={cx(
                'flex flex-1 cursor-pointer flex-col items-start rounded-sm border-t border-border pt-12 pb-4 text-left',
                'tablet:border-t-0 tablet:border-l tablet:pt-4 tablet:pl-16',
                'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus',
              )}
            >
              <span className={cx('flex items-center gap-4 text-xs', shownError ? 'text-danger' : 'text-text-muted')}>
                <Icon as={CalendarDays} size={14} /> Дати
              </span>
              <span className={cx('text-base', range.from ? 'text-text' : 'text-text-muted')}>
                {range.from ? formatRange(range.from, range.to) : 'Коли забрати й повернути'}
              </span>
            </button>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              side="bottom"
              align="start"
              sideOffset={12}
              collisionPadding={16}
              data-component="date-picker"
              className="z-40 flex w-max flex-col gap-16 rounded-md border border-border bg-surface p-16 text-text"
            >
              <DateRangeCalendar value={range} onChange={r => { setRange(r); setError(null); }} />
              <div className="flex items-center justify-between gap-16 border-t border-border pt-12">
                <p className="text-sm text-text-muted" aria-live="polite">
                  {days > 0 ? `${pluralDays(days)} · повернення до 10:00` : range.from ? 'Тепер оберіть дату повернення' : 'Оберіть дату, коли заберете авто'}
                </p>
                <Popover.Close asChild>
                  <Button variant="secondary" size="sm" type="button">Готово</Button>
                </Popover.Close>
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>

        <Button type="submit" loading={submitting} className="w-full tablet:w-auto">
          <Icon as={Search} size={18} />
          {submitting ? 'Шукаємо…' : 'Знайти'}
        </Button>
      </form>
      {shownError && (
        <p id={`${id}-dates-error`} role="alert" className="self-start rounded-sm bg-surface px-12 py-8 text-sm text-danger">
          {shownError}
        </p>
      )}
    </div>
  );
}
