import {
  format,
  addDays,
  addMonths,
  compareAsc,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  isToday,
  isWithinInterval,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  differenceInYears,
  Interval,
  DateArg,
} from 'date-fns';

export {
  format,
  addDays,
  addMonths,
  compareAsc,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  isToday,
  isWithinInterval,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
};

type DateDef = DateArg<Date>;

export function nowNoTime() {
  const dateNow = new Date();
  dateNow.setHours(0, 0, 0, 0);
  return dateNow;
}

export function getNoTime(date: DateDef) {
  const dateLocal = new Date(date);
  dateLocal.setHours(0, 0, 0, 0);
  return dateLocal;
}

// prettier-ignore
export function equalDateNoTime(date1?: Date | null, date2?: Date | null) {
  if (!date1 || !date2) return false;
  return (
    date1.getDate() === date2.getDate()
    && date1.getMonth() === date2.getMonth()
    && date1.getFullYear() === date2.getFullYear()
  );
}

export function isBeforeNoTime(date1: DateDef, date2: DateDef) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  d1.setHours(0, 0, 0, 0);
  d2.setHours(0, 0, 0, 0);
  return isBefore(d1, d2);
}

export function isAfterNoTime(date1: DateDef, date2: DateDef) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  d1.setHours(0, 0, 0, 0);
  d2.setHours(0, 0, 0, 0);
  return isAfter(d1, d2);
}

export function isWithinIntervalClosed(date: Date, { start, end }: Interval) {
  return isWithinInterval(date, { start, end }) || equalDateNoTime(date, start as Date) || equalDateNoTime(date, end as Date);
}

export function getDateRangeInclusive(startDate: Date, stopDate: Date) {
  const dateArray = [];
  const start = startDate;
  const stop = stopDate;
  start.setHours(0, 0, 0, 0);
  stop.setHours(0, 0, 0, 0);
  let next = start;
  while (next <= stop) {
    const current = next;
    current.setHours(0, 0, 0, 0);
    dateArray.push(current);
    next = addDays(current, 1);
  }
  return dateArray;
}

export function getDateRangeExclusive(startDate: DateDef, stopDate: DateDef) {
  const dateArray = [];
  const start = new Date(startDate);
  const stop = new Date(stopDate);
  start.setHours(0, 0, 0, 0);
  stop.setHours(0, 0, 0, 0);
  let next = start;
  while (next < stop) {
    const current = next;
    current.setHours(0, 0, 0, 0);
    dateArray.push(current);
    next = addDays(current, 1);
  }
  return dateArray;
}

export function getMonthDates(month: number, year: number) {
  if (month < new Date().getMonth()) return [];

  const firstOfMonth = new Date();
  const lastOfMonth = new Date();

  if (month !== new Date().getMonth()) {
    // Only set the first of the month, if we're not in the current month
    firstOfMonth.setFullYear(year, month, 1);
  }
  lastOfMonth.setFullYear(year, month + 1, 0);
  return getDateRangeInclusive(firstOfMonth, lastOfMonth);
}

// prettier-ignore
export function getAllDaysInMonth(month: number, year: number) {
  return Array.from(
    { length: new Date(year, month, 0).getDate() },
    (_, i) => new Date(year, month - 1, i + 1)
  );
}

export function getMaxAllowedBirth() {
  const maxBirth = new Date();
  maxBirth.setFullYear(maxBirth.getFullYear() - 18);
  return maxBirth;
}

// prettier-ignore
export function formatBookDates(from: DateDef, to: DateDef) {
  const dateFrom = new Date(from);
  const dateTo = new Date(to);
  const fromFormatted = isSameMonth(dateFrom, dateTo)
    ? format(dateFrom, 'dd')
    : format(dateFrom, 'dd MMM');
  const toFormatted = format(dateTo, 'dd MMM, yyyy');
  return `${fromFormatted} - ${toFormatted}`;
}

export function isAdult(dob: DateDef) {
  const today = new Date();
  const dateOfBirth = new Date(dob);
  const age = differenceInYears(today, dateOfBirth);
  return age >= 18;
}
