import * as Popover from '@radix-ui/react-popover';
import { ChevronDown, CircleAlert } from 'lucide-react';
import { useId, useRef, useState, type FormEvent } from 'react';
import type React from 'react';
import { CITIES } from '../data/cities';
import { TODAY, daysBetween, formatDay, pluralDays, sameDay } from '../lib/format';
import { Button } from './Button';
import { cx } from './cx';
import { DateRangeCalendar, type Range } from './DateRangeCalendar';
import { Icon } from './Icon';

export type SearchValue = { city: string; from: Date; to: Date };
type DateField = 'from' | 'to';
export type SearchError = { field: DateField; message: string };

export function validateRange(r: Range): SearchError | null {
  if (!r.from) return { field: 'from', message: 'Оберіть дату, коли заберете авто' };
  if (r.from < TODAY && !sameDay(r.from, TODAY)) return { field: 'from', message: 'Ця дата вже минула — оберіть сьогодні або пізніше' };
  if (!r.to) return { field: 'to', message: 'Оберіть дату повернення' };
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
export const PICKER_PANEL =
  'z-40 flex w-(--radix-popover-content-available-width) max-w-text flex-col gap-16 rounded-lg border border-border bg-surface p-16 text-text tablet:w-max';

// One segment of the pill (Wander: Where | When | Who). Hover lights the segment, not the whole bar.
const segment =
  'relative flex min-w-0 flex-1 cursor-pointer flex-col items-start rounded-sm px-16 py-8 text-left ' +
  'transition-colors duration-(--duration-fast) ease-out hover:bg-surface-alt active:bg-border ' +
  'tablet:rounded-full tablet:px-24';

/**
 * Hero search: city, pick-up date, return date and one primary action.
 * Tablet and up: one white pill with segmented fields over the bottom of the hero photo (Wander, etalon-light).
 * Phones: a stacked white card. States: empty, filled, error (missing or past dates), date picker open, submitting.
 * An error marks the date field it is about, is announced, and moves focus to that field.
 */
export function SearchBar({ initial, onSearch, submitting, staticOpen, forceError, idPrefix, force, label = 'Пошук авто', className }: {
  initial: { city: string; range: Range };
  onSearch: (v: SearchValue) => void;
  submitting?: boolean;
  /** states.html only: the date panel rendered inline (no portal), a forced error, forced pseudo-states. */
  staticOpen?: boolean;
  forceError?: SearchError;
  idPrefix?: string;
  force?: { select?: string; from?: string; to?: string; submit?: string };
  /** Accessible name of the search landmark; states.html gives each specimen its own. */
  label?: string;
  className?: string;
}) {
  const uid = useId();
  const id = idPrefix ?? uid;
  const [city, setCity] = useState(initial.city);
  const [range, setRange] = useState<Range>(initial.range);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<SearchError | null>(null);
  const fromRef = useRef<HTMLButtonElement>(null);
  const toRef = useRef<HTMLButtonElement>(null);
  const shownError = forceError ?? error;
  const days = range.from && range.to ? daysBetween(range.from, range.to) : 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const problem = validateRange(range);
    setError(problem);
    if (problem) { (problem.field === 'from' ? fromRef : toRef).current?.focus(); return; }
    onSearch({ city, from: range.from!, to: range.to! });
  };

  const dateButton = (field: DateField) => {
    const value = range[field];
    const invalid = shownError?.field === field;
    return (
      <button
        ref={field === 'from' ? fromRef : toRef}
        type="button"
        data-component="date-picker"
        data-force={force?.[field]}
        aria-haspopup="dialog"
        aria-expanded={staticOpen || open}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${id}-error` : undefined}
        onClick={() => setOpen(true)}
        className={cx(
          segment,
          // Hairline between segments: on top on phones, on the left from tablet. Invalid: a danger border around the
          // field instead, so the focus outline stays free for keyboard focus.
          invalid
            ? 'border border-danger'
            : 'border-t border-border tablet:border-t-0 tablet:before:absolute tablet:before:inset-y-12 tablet:before:left-0 tablet:before:border-l tablet:before:border-border',
        )}
      >
        <span className={cx('flex items-center gap-4 text-xs', invalid ? 'text-danger' : 'text-text-muted')}>
          {invalid && <Icon as={CircleAlert} size={12} />}
          {field === 'from' ? 'Забрати' : 'Повернути'}
        </span>
        <span className={cx('max-w-full truncate text-base', value ? 'text-text' : 'text-text-muted')}>
          {value ? formatDay(value) : 'Додати дату'}
        </span>
      </button>
    );
  };

  return (
    <div className={cx('relative w-full', className)}>
      <form
        data-component="search-bar"
        role="search"
        aria-label={label}
        noValidate
        onSubmit={submit}
        className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-8 text-text tablet:flex-row tablet:items-center tablet:rounded-full tablet:border-0"
      >
        <label className={cx(segment, 'focus-within:bg-surface-alt')} data-force={force?.select}>
          <span className="text-xs text-text-muted">Місто</span>
          <select
            data-component="select"
            value={city}
            onChange={e => setCity(e.target.value)}
            className="w-full cursor-pointer appearance-none rounded-sm bg-transparent pr-24 text-base text-text focus-visible:outline-offset-8"
          >
            {CITIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <Icon as={ChevronDown} size={16} className="pointer-events-none absolute right-16 bottom-12 text-text-muted tablet:right-24" />
        </label>

        <Popover.Root open={staticOpen ? false : open} onOpenChange={setOpen}>
          <Popover.Anchor className="flex flex-col gap-4 tablet:flex-2 tablet:flex-row">
            {dateButton('from')}
            {dateButton('to')}
          </Popover.Anchor>
          <Popover.Portal>
            <Popover.Content
              side="bottom"
              align="start"
              sideOffset={12}
              collisionPadding={16}
              data-section="hero"
              data-component="date-picker"
              aria-label="Вибір дат поїздки"
              className={PICKER_PANEL}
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

        <Button type="submit" loading={submitting} data-force={force?.submit} className="mt-4 w-full tablet:mt-0 tablet:w-auto">
          {submitting ? 'Шукаємо…' : 'Знайти авто'}
        </Button>
      </form>

      {shownError && (
        // Phones: under the card. Tablet and up: a white chip right above the pill, so it never sits on the photo.
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-8 flex items-center gap-8 rounded-sm bg-surface px-16 py-8 text-sm text-danger tablet:absolute tablet:bottom-full tablet:left-0 tablet:mt-0 tablet:mb-8 tablet:rounded-full"
        >
          <Icon as={CircleAlert} size={16} className="shrink-0" />
          {shownError.message}
        </p>
      )}

      {staticOpen && (
        <div data-component="date-picker" data-state="open" className={cx(PICKER_PANEL, 'mt-12')}>
          <DatePickerPanel range={range} days={days} onChange={setRange}
            footerAction={<Button variant="secondary" size="sm" type="button">Готово</Button>} />
        </div>
      )}
    </div>
  );
}
