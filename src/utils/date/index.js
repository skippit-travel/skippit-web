import formatFns from 'date-fns/format';
import compareAscFns from 'date-fns/compareAsc';

export function now() {
  const dateNow = new Date();
  dateNow.setHours(12, 0, 0, 0);
  return dateNow;
}

export function getDate(date) {
  const dateLocal = new Date(date);
  dateLocal.setHours(12, 0, 0, 0);
  return dateLocal;
}

export function format(date, formatStr, options) {
  return formatFns(date, formatStr, options);
}

export function compareAsc(dateLeft, dateRight) {
  return compareAscFns(dateLeft, dateRight);
}

export function equalDate(date1, date2) {
  if (!date1 || !date2) return false;
  return (
    date1.getDate() === date2.getDate()
    && date1.getMonth() === date2.getMonth()
    && date1.getFullYear() === date2.getFullYear()
  );
}

export function addDays(date, days) {
  const dateNew = new Date(date);
  dateNew.setDate(dateNew.getDate() + days);
  return dateNew;
}

export function getDateRangeInclusive(startDate, stopDate) {
  const dateArray = [];
  const start = startDate;
  const stop = stopDate;
  start.setHours(12, 0, 0, 0);
  stop.setHours(12, 0, 0, 0);
  let next = start;
  while (next <= stop) {
    const current = next;
    current.setHours(12, 0, 0, 0);
    dateArray.push(current);
    next = addDays(current, 1);
  }
  return dateArray;
}

export function getDateRangeExclusive(startDate, stopDate) {
  const dateArray = [];
  const start = startDate;
  const stop = stopDate;
  start.setHours(12, 0, 0, 0);
  stop.setHours(12, 0, 0, 0);
  let next = start;
  while (next < stop) {
    const current = next;
    current.setHours(12, 0, 0, 0);
    dateArray.push(current);
    next = addDays(current, 1);
  }
  return dateArray;
}

export function getMonthDates(month, year) {
  const firstOfMonth = new Date();
  const lastOfMonth = new Date();
  firstOfMonth.setFullYear(year, month, 1);
  lastOfMonth.setFullYear(year, month + 1, 0);
  return getDateRangeInclusive(firstOfMonth, lastOfMonth);
}

export function getMaxAllowedBirth() {
  const maxBirth = new Date();
  maxBirth.setFullYear(maxBirth.getFullYear() - 18);
  return maxBirth;
}
