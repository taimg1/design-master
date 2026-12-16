import * as Popover from '@radix-ui/react-popover';
import { CalendarDays, ChevronDown, CircleAlert } from 'lucide-react';
import { useId, useRef, useState, type FormEvent } from 'react';
import type React from 'react';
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

/** Calendar plus its footer: the content of the date picker, in a popover on the page and inline on states.html. */
export function DatePickerPanel({ range, onChange, days, footerAction }: {
  range: Range;
  onChange: (r: Range) => void;
  days: number;
  footerAction: React.ReactNode;
}) {
  return (
    <>
      <DateRangeCalendar value={range} onChange={onChange} />
      <div className="flex items-center justify-between gap-16 border-t border-border pt-12">
        <p className="text-sm text-text-muted" aria-live="polite">
          {days > 0 ? `${pluralDays(days)} · повернення до 10:00` : range.from ? 'Тепер оберіть дату повернення' : 'Оберіть дату, коли заберете авто'}
        </p>
        {footerAction}
      </div>
    </>
  );
}

const PANEL =
  'z-40 flex w-(--radix-popover-content-available-width) max-w-text flex-col gap-16 rounded-lg border border-border bg-surface p-16 text-text tablet:w-max';

/**
 * Wander-inspired segmented white search pill with a single Rivian amber primary CTA.
 * Validation errors render in normal flow (never overlapping the hero proof strip or neighbouring specimens).
 */
export function SearchBar({
  initial,
  onSearch,
  submitting,
  staticOpen,
  forceError,
  idPrefix,
  force,
  label = 'Пошук авто',
  bordered,
}: {
  initial: { city: string; range: Range };
  onSearch: (v: SearchValue) => void;
  submitting?: boolean;
  staticOpen?: boolean;
  forceError?: string;
  idPrefix?: string;
  force?: { select?: string; dates?: string; submit?: string };
  label?: string;
  bordered?: boolean;
}) {
  const uid = useId();
  const id = idPrefix ?? uid;
  const [city, setCity] = useState(initial.city);
  const [range, setRange] = useState<Range>(initial.range);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const datesRef = useRef<HTMLButtonElement>(null);
  const shownError = forceError ?? error;
  const days = range.from && range.to ? daysBetween(range.from, range.to) : 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const problem = validateRange(range);
    setError(problem);
    if (problem) {
      datesRef.current?.focus();
      return;
    }
    onSearch({ city, from: range.from!, to: range.to! });
  };

  return (
    <div className="flex w-full flex-col gap-8">
      <form
        data-component="search-bar"
        role="search"
        aria-label={label}
        noValidate
        onSubmit={submit}
        className={cx(
          'flex flex-col gap-8 rounded-lg border border-border bg-surface p-8 text-text',
          'tablet:flex-row tablet:items-center tablet:gap-8 tablet:rounded-full tablet:p-8',
          !bordered && 'tablet:border-transparent',
        )}
      >
        <label
          className={cx(
            'relative flex flex-1 cursor-pointer flex-col rounded-sm transition-colors duration-(--duration-fast) ease-out hover:bg-surface-alt tablet:rounded-full',
            force?.select === 'hover' && 'bg-surface-alt',
          )}
        >
          {/* Label sits inside the select's top padding so the select element itself is 56px tall (>= 44px touch target). */}
          <span className="pointer-events-none absolute top-8 left-16 text-xs text-text-muted tablet:left-24">Місто</span>
          <select
            data-component="select"
            data-force={force?.select}
            value={city}
            onChange={e => setCity(e.target.value)}
            className="w-full cursor-pointer appearance-none rounded-sm bg-transparent pt-24 pr-40 pb-8 pl-16 text-base font-medium text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus tablet:rounded-full tablet:pl-24"
          >
            {CITIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <Icon as={ChevronDown} size={16} className="pointer-events-none absolute right-16 bottom-12 text-text-muted tablet:right-24" />
        </label>

        <span aria-hidden="true" className="hidden h-32 w-0 border-l border-border tablet:block" />

        <div className="relative flex flex-1 flex-col gap-8 border-t border-border pt-8 tablet:border-t-0 tablet:pt-0">
          <Popover.Root open={staticOpen ? false : open} onOpenChange={setOpen}>
            <Popover.Trigger asChild>
              <button
                ref={datesRef}
                type="button"
                data-component="date-picker"
                data-force={force?.dates}
                aria-expanded={staticOpen || open}
                aria-invalid={Boolean(shownError) || undefined}
                aria-describedby={shownError ? `${id}-dates-error` : undefined}
                className={cx(
                  'flex w-full cursor-pointer flex-col items-start px-16 py-8 text-left transition-colors duration-(--duration-fast) ease-out hover:bg-surface-alt tablet:px-24',
                  shownError
                    ? 'rounded-sm border border-danger tablet:rounded-full'
                    : 'rounded-sm tablet:rounded-full',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
                )}
              >
                <span className={cx('flex items-center gap-4 text-xs', shownError ? 'text-danger' : 'text-text-muted')}>
                  <Icon as={shownError ? CircleAlert : CalendarDays} size={14} /> Дати поїздки
                </span>
                <span className={cx('text-base', range.from ? 'font-medium text-text' : 'text-text-muted')}>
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
                data-section="hero"
                data-component="date-picker"
                aria-label="Вибір дат поїздки"
                className={PANEL}
              >
                <DatePickerPanel
                  range={range}
                  days={days}
                  onChange={r => { setRange(r); setError(null); }}
                  footerAction={<Popover.Close asChild><Button variant="secondary" size="sm" type="button">Готово</Button></Popover.Close>}
                />
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        </div>

        <Button type="submit" loading={submitting} data-force={force?.submit} className="w-full shrink-0 tablet:w-auto">
          {submitting ? 'Шукаємо…' : 'Знайти авто'}
        </Button>
      </form>

      {/* In-flow validation error aligned under the Dates field on tablet+ and full-width on mobile. */}
      {shownError && (
        <div className="tablet:grid tablet:grid-cols-2 tablet:gap-16">
          <div aria-hidden="true" className="hidden tablet:block" />
          <p
            id={`${id}-dates-error`}
            role="alert"
            className="flex items-center gap-8 self-start rounded-sm border border-danger bg-surface px-12 py-8 text-sm text-danger"
          >
            <Icon as={CircleAlert} size={16} className="shrink-0" />
            <span>{shownError}</span>
          </p>
        </div>
      )}

      {staticOpen && (
        <div data-component="date-picker" data-state="open" className={PANEL}>
          <DatePickerPanel
            range={range}
            days={days}
            onChange={setRange}
            footerAction={<Button variant="secondary" size="sm" type="button">Готово</Button>}
          />
        </div>
      )}
    </div>
  );
}
