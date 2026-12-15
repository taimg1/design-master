import * as Popover from '@radix-ui/react-popover';
import { CalendarDays, ChevronDown, CircleAlert, Search } from 'lucide-react';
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

// Phones: as wide as the viewport allows, so each day column is at least 44 px. Tablet and up: sized by its content.
const PANEL =
  'z-40 flex w-(--radix-popover-content-available-width) max-w-text flex-col gap-16 rounded-md border border-border bg-surface p-16 text-text tablet:w-max';

/**
 * Hero search: city, dates, one primary action. A pill on tablet and up, a stacked card on phones.
 * States: empty (no dates), filled, error (missing or past dates), date picker open, submitting.
 * An error is shown under the field it is about, marks that field, and moves focus to it.
 */

export function SearchBar({ initial, onSearch, submitting, staticOpen, forceError, idPrefix, force, label = 'Пошук авто' }: {
  initial: { city: string; range: Range };
  onSearch: (v: SearchValue) => void;
  submitting?: boolean;
  /** states.html only: the date panel rendered inline (no portal), a forced error, forced pseudo-states. */
  staticOpen?: boolean;
  forceError?: string;
  idPrefix?: string;
  force?: { select?: string; dates?: string; submit?: string };
  /** Accessible name of the search landmark; states.html gives each specimen its own. */
  label?: string;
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
    if (problem) { datesRef.current?.focus(); return; }
    onSearch({ city, from: range.from!, to: range.to! });
  };

  return (
    <div className="flex w-full max-w-text flex-col gap-8">
      <form
        data-component="search-bar"
        role="search"
        aria-label={label}
        noValidate
        onSubmit={submit}
        className="flex flex-col gap-12 rounded-lg bg-surface p-16 text-text tablet:flex-row tablet:items-center tablet:gap-16 tablet:rounded-full tablet:py-8 tablet:pr-8 tablet:pl-32"
      >
        <label className="relative flex flex-1 flex-col">
          {/* The label sits inside the select's top padding, so the whole field (53 px tall) is the tap target. */}
          <span className="pointer-events-none absolute top-4 left-0 text-xs text-text-muted">Місто</span>
          <select
            data-component="select"
            data-force={force?.select}
            value={city}
            onChange={e => setCity(e.target.value)}
            className="w-full cursor-pointer appearance-none rounded-sm bg-transparent pt-24 pr-24 pb-4 text-base text-text hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            {CITIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <Icon as={ChevronDown} size={16} className="pointer-events-none absolute right-0 bottom-8 text-text-muted" />
        </label>

        <div className="relative flex flex-1 flex-col gap-8">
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
                'flex cursor-pointer flex-col items-start rounded-sm text-left hover:text-accent-hover',
                // Invalid: the divider becomes a danger border around the field (on top of the red label and icon),
                // so the focus outline stays free to show keyboard focus.
                shownError
                  ? 'rounded-md border border-danger px-12 py-8 tablet:px-16 tablet:py-4'
                  : 'border-t border-border pt-12 pb-4 tablet:border-t-0 tablet:border-l tablet:pt-4 tablet:pl-16',
                'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus',
              )}
            >
              <span className={cx('flex items-center gap-4 text-xs', shownError ? 'text-danger' : 'text-text-muted')}>
                <Icon as={shownError ? CircleAlert : CalendarDays} size={14} /> Дати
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
              data-section="hero"
              data-component="date-picker"
              aria-label="Вибір дат поїздки"
              className={PANEL}
            >
              <DatePickerPanel
                range={range}
                days={days}
                onChange={r => { setRange(r); setError(null); }}
                footerAction={<Popover.Close asChild><Button variant="secondary" type="button">Готово</Button></Popover.Close>}
              />
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
        {shownError && (
          // Under the dates field: in the card's flow on phones, hanging below the pill on tablet and up.
          <p
            id={`${id}-dates-error`}
            role="alert"
            className="flex items-center gap-8 text-sm text-danger tablet:absolute tablet:top-full tablet:left-0 tablet:mt-16 tablet:rounded-sm tablet:bg-surface tablet:px-12 tablet:py-8 tablet:whitespace-nowrap"
          >
            <Icon as={CircleAlert} size={16} className="shrink-0" />
            {shownError}
          </p>
        )}
        </div>

        <Button type="submit" loading={submitting} data-force={force?.submit} className="w-full tablet:w-auto">
          <Icon as={Search} size={18} />
          {submitting ? 'Шукаємо…' : 'Знайти'}
        </Button>
      </form>
      {staticOpen && (
        <div data-component="date-picker" data-state="open" className={PANEL}>
          <DatePickerPanel range={range} days={days} onChange={setRange}
            footerAction={<Button variant="secondary" type="button">Готово</Button>} />
        </div>
      )}
    </div>
  );
}
