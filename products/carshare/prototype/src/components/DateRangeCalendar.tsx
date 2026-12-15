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
        <button type="button" onClick={() => shift(-1)} disabled={atFirstMonth} aria-label="Попередній місяць"
          className="flex items-center justify-center rounded-full p-12 text-text hover:bg-surface-alt active:bg-border disabled:text-border disabled:hover:bg-transparent">
          <Icon as={ChevronLeft} />
        </button>
        <p className="font-heading text-lg font-medium" aria-live="polite">{MONTHS[view.m]} {view.y}</p>
        <button type="button" onClick={() => shift(1)} aria-label="Наступний місяць"
          className="flex items-center justify-center rounded-full p-12 text-text hover:bg-surface-alt active:bg-border">
          <Icon as={ChevronRight} />
        </button>
      </div>
      <div role="grid" aria-label={`${MONTHS[view.m]} ${view.y}`} className="grid grid-cols-7 gap-y-4 text-center">
        {WEEKDAYS.map(w => <span key={w} role="columnheader" className="pb-4 text-xs text-text-muted">{w}</span>)}
        {monthGrid(view.y, view.m).map((day, i) => {
          if (!day) return <span key={`e${i}`} />;
          const past = day < TODAY && !sameDay(day, TODAY);
          const isFrom = value.from && sameDay(day, value.from);
          const isTo = value.to && sameDay(day, value.to);
          const inRange = value.from && value.to && day > value.from && day < value.to;
          return (
            <span key={day.toISOString()} role="gridcell" className={cx('flex justify-center', inRange && 'bg-surface-alt', isFrom && value.to && 'rounded-l-full bg-surface-alt', isTo && 'rounded-r-full bg-surface-alt')}>
              <button
                type="button"
                disabled={past}
                aria-pressed={Boolean(isFrom || isTo)}
                aria-label={`${day.getDate()} ${MONTHS[day.getMonth()].toLowerCase()}${sameDay(day, TODAY) ? ', сьогодні' : ''}`}
                onClick={() => pick(day)}
                className={cx(
                  // 44 px tall (py-12 + 20 px line) and as wide as the column: a touch target on a 390 px phone.
                  'flex w-full items-center justify-center rounded-full px-12 py-12 text-sm transition-colors duration-(--duration-fast) ease-out',
                  isFrom || isTo ? 'bg-accent font-semibold text-on-accent hover:bg-accent-hover' : 'text-text hover:bg-border active:bg-border',
                  sameDay(day, TODAY) && !(isFrom || isTo) && 'border border-text',
                  past && 'text-text-muted line-through hover:bg-transparent',
                )}
              >
                {day.getDate()}
              </button>
            </span>
          );
        })}
      </div>
    </div>
  );
}
