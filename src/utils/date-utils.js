import addDaysFns from 'date-fns/addDays';

export function now() {
  const dateNow = new Date();
  dateNow.setHours(12, 0, 0, 0);
  return dateNow;
}

export function equalDate(date1, date2) {
  if (!date1 || !date2) return false;
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  d1.setHours(12, 0, 0, 0);
  d2.setHours(12, 0, 0, 0);
  return d1.getTime() === d2.getTime();
}

export function getDates(startDate, stopDate) {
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
    next = addDaysFns(current, 1);
  }
  return dateArray;
}

export function getMonthDates(month, year) {
  const firstOfMonth = new Date();
  const lastOfMonth = new Date();
  firstOfMonth.setFullYear(year, month, 1);
  lastOfMonth.setFullYear(year, month + 1, 0);
  return getDates(firstOfMonth, lastOfMonth);
}

export function addDays(date, days) {
  const dateNew = new Date(date);
  dateNew.setDate(dateNew.getDate() + days);
  return dateNew;
}
