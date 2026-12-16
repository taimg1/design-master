import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { MONTHS, TODAY, WEEKDAYS, sameDay } from '../lib/format';
import { cx } from './cx';
import { Icon } from './Icon';

export type Range = { from: Date | null; to: Date | null };

function monthGrid(year: number, month: number): Array<Date | null> {
  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7; // Monday first
  const days = new Date(year, month + 1, 0).getDate();
  const cells: Array<Date | null> = Array.from({ length: lead }, () => null);
  for (let d = 1; d <= days; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7) cells.push(null);
  return cells;
}

function weeks<T>(cells: T[]): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < cells.length; i += 7) out.push(cells.slice(i, i + 7));
  return out;
}

/** One-month range calendar. Past days are disabled; the first click sets pick-up, the second sets return. */
export function DateRangeCalendar({ value, onChange }: { value: Range; onChange: (r: Range) => void }) {
  const start = value.from ?? TODAY;
  const [view, setView] = useState({ y: start.getFullYear(), m: start.getMonth() });
  const atFirstMonth = view.y === TODAY.getFullYear() && view.m === TODAY.getMonth();

  const shift = (delta: number) => setView(v => {
    const d = new Date(v.y, v.m + delta, 1);
    return { y: d.getFullYear(), m: d.getMonth() };
  });

  const pick = (day: Date) => {
    if (!value.from || value.to || day <= value.from) onChange({ from: day, to: null });
    else onChange({ from: value.from, to: day });
  };

  return (
    <div className="flex flex-col gap-12">
      <div className="flex items-center justify-between gap-12">
        <button
          type="button"
          onClick={() => shift(-1)}
          disabled={atFirstMonth}
          aria-label="Попередній місяць"
          className="flex cursor-pointer items-center justify-center rounded-full p-16 text-text transition-colors duration-(--duration-fast) ease-out hover:bg-surface-alt active:bg-border disabled:cursor-not-allowed disabled:text-border-strong disabled:hover:bg-transparent"
        >
          <Icon as={ChevronLeft} size={16} />
        </button>
        <p className="font-heading text-lg font-medium tracking-display" aria-live="polite">
          {MONTHS[view.m]} {view.y}
        </p>
        <button
          type="button"
          onClick={() => shift(1)}
          aria-label="Наступний місяць"
          className="flex cursor-pointer items-center justify-center rounded-full p-16 text-text transition-colors duration-(--duration-fast) ease-out hover:bg-surface-alt active:bg-border"
        >
          <Icon as={ChevronRight} size={16} />
        </button>
      </div>

      {/* grid -> row -> columnheader / gridcell, so assistive tech reads it as a calendar table. */}
      <div role="grid" aria-label={`${MONTHS[view.m]} ${view.y}`} className="flex flex-col gap-4 text-center">
        <div role="row" className="grid grid-cols-7">
          {WEEKDAYS.map(w => (
            <span key={w} role="columnheader" className="pb-4 font-mono text-xs text-text-muted">
              {w}
            </span>
          ))}
        </div>
        {weeks(monthGrid(view.y, view.m)).map((week, wi) => (
          <div key={wi} role="row" className="grid grid-cols-7">
            {week.map((day, i) => {
              if (!day) return <span key={`e${i}`} role="gridcell" />;
              const past = day < TODAY && !sameDay(day, TODAY);
              const isFrom = value.from && sameDay(day, value.from);
              const isTo = value.to && sameDay(day, value.to);
              const inRange = value.from && value.to && day > value.from && day < value.to;
              return (
                <span
                  key={day.toISOString()}
                  role="gridcell"
                  className={cx(
                    'flex justify-center',
                    inRange && 'bg-surface-alt',
                    isFrom && value.to && 'rounded-l-full bg-surface-alt',
                    isTo && 'rounded-r-full bg-surface-alt',
                  )}
                >
                  <button
                    type="button"
                    disabled={past}
                    aria-pressed={Boolean(isFrom || isTo)}
                    aria-label={`${day.getDate()} ${MONTHS[day.getMonth()].toLowerCase()}${sameDay(day, TODAY) ? ', сьогодні' : ''}`}
                    onClick={() => pick(day)}
                    className={cx(
                      // 44px+ tall touch target on 390px phones.
                      'flex w-full cursor-pointer items-center justify-center rounded-full px-12 py-12 font-mono text-sm transition-colors duration-(--duration-fast) ease-out tablet:px-16',
                      isFrom || isTo
                        ? 'bg-surface-inverse font-medium text-text-inverse hover:bg-text-muted'
                        : 'text-text hover:bg-surface-alt active:bg-border',
                      sameDay(day, TODAY) && !(isFrom || isTo) && 'border border-border-strong',
                      past && 'cursor-not-allowed text-text-muted line-through hover:bg-transparent',
                    )}
                  >
                    {day.getDate()}
                  </button>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
