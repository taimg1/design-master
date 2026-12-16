const uah = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 0 });

/** "1 100 грн" with the locale's narrow space grouping. */
export const formatNumber = (value: number) => uah.format(value);
export const formatUah = (value: number) => `${uah.format(value)} грн`;

export const formatRating = (value: number) => value.toLocaleString('uk-UA', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const MONTHS_GEN = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
export const MONTHS = ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'];
export const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];

/** "19–21 грудня", "30 грудня – 2 січня". */
export function formatRange(from: Date | null, to: Date | null): string {
  if (!from) return '';
  if (!to) return `${from.getDate()} ${MONTHS_GEN[from.getMonth()]} – …`;
  if (from.getMonth() === to.getMonth()) return `${from.getDate()}–${to.getDate()} ${MONTHS_GEN[to.getMonth()]}`;
  return `${from.getDate()} ${MONTHS_GEN[from.getMonth()]} – ${to.getDate()} ${MONTHS_GEN[to.getMonth()]}`;
}

export const daysBetween = (from: Date, to: Date) => Math.round((to.getTime() - from.getTime()) / 86_400_000);

/** 1 доба, 2 доби, 5 діб. */
export function pluralDays(n: number): string {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return `${n} доба`;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} доби`;
  return `${n} діб`;
}

/** The prototype's "today", fixed so screenshots are reproducible. */
export const TODAY = new Date(2026, 11, 15);
export const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

const WEEKDAYS_SHORT = ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
/** "19 грудня, сб". */
export const formatDay = (d: Date) => `${d.getDate()} ${MONTHS_GEN[d.getMonth()]}, ${WEEKDAYS_SHORT[d.getDay()]}`;
