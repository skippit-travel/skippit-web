import { useState, useCallback } from 'react';
import { compareAsc, equalDate, format, getMonthDates, now } from 'utils/date';

function calculateFirstCurrentMonth(items, disabledDays) {
  // If there are selected items the active month is the month of the first selected
  if (items?.length) {
    return new Date(items[0].date);
  }

  // If no selected items,
  // then active month is the first with at least one non-disabled day
  function activeMonth(month, year) {
    const monthDays = getMonthDates(month, year);
    const remainderDays = monthDays
      // filter out all items of the month that are in the past
      .filter(monthDay => compareAsc(new Date(monthDay), now()) > 0)
      // filter out all items of the month that exist in the disabled items
      .filter(monthDay =>
        !disabledDays
          ?.filter(disabledDay => equalDate(new Date(disabledDay), new Date(monthDay)))
          ?.length > 0
      );

    // if there are remainder items then this month is the one we should show
    if (remainderDays.length > 0) {
      return new Date(year, month, 1);
    }

    // else continue to check next month
    const newMonth = month < 11 ? month + 1 : 0;
    const newYear = month < 11 ? year : year + 1;
    return activeMonth(newMonth, newYear);
  }

  const today = now();
  return activeMonth(today.getMonth(), today.getFullYear());
}

export default function useAvailabilityItem(items, disabledDays, onDayChange) {
  const [month, setMonth] = useState(calculateFirstCurrentMonth(items, disabledDays));

  //
  // Select all month days
  //
  const selectActiveMonth = useCallback(() => {
    const monthDays = getMonthDates(month.getMonth(), month.getFullYear());
    const values = [...items];
    monthDays
      .filter(monthDay => !disabledDays
          ?.filter(disabledDay => equalDate(new Date(disabledDay), new Date(monthDay)))
          ?.length > 0
      )
      .forEach(monthDay => {
      // Only add the items that are not already selected
      const index = values.findIndex(v => equalDate(new Date(v.date), new Date(monthDay)));
      if (index === -1) values.push({ date: format(monthDay, 'yyyy-MM-dd') });
    });
    values.sort((d1, d2) => d1 - d2);
    onDayChange(values);
  }, [items, month, disabledDays, onDayChange]);

  //
  // Clear all month days
  //
  const clearActiveMonth = useCallback(() => {
    const monthDays = getMonthDates(month.getMonth(), month.getFullYear());
    const values = [...items];
    monthDays.forEach(d => {
      const index = values.findIndex(v => equalDate(new Date(v.date), new Date(d)));
      if (index !== -1) values.splice(index, 1);
    });
    values.sort((d1, d2) => d1 - d2);
    onDayChange(values);
  }, [items, month, onDayChange]);

  return {
    activeMonth: month,
    onChangeActiveMonth: date => setMonth(date),
    selectActiveMonth,
    clearActiveMonth,
  }
}