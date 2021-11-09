import PropTypes from 'prop-types';
import { useMemo, useCallback } from 'react';
import DayPicker from 'react-day-picker';
import { now, equalDate, compareAsc, getMonthDates } from 'utils/date';
import 'react-day-picker/lib/style.css';

const SelectDay = ({ value, disabledDays, onDayChange, onMonthChange }) => {

  const month = useMemo(() => {
    if (!value) return now();

    // If no values in current availability period, then calculate which month to show
    if (value?.length === 0) {
      function activeMonth(month, year) {
        const monthDays = getMonthDates(month, year);
        const remainderDays = monthDays
          // filter out all days of the month that are in the past
          .filter(monthDay => compareAsc(new Date(monthDay), now()) > 0)
          // filter out all days of the month that exist in the disabled days
          .filter(monthDay =>
            !disabledDays
              ?.filter(disabledDay => equalDate(new Date(disabledDay), new Date(monthDay)))
              ?.length > 0
          );

        // if there are remainder days then this month is the one we should show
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

    // Else if there are selected days in availability period,
    // calculate the month to show based on the selected days
    const currentDate = now();
    const firstDay = new Date(value?.[0]?.date);
    if (firstDay > currentDate) {
      return firstDay;
    }
    return currentDate;
  }, [value, disabledDays]);

  const onDayClick = useCallback(() => (day, modifiers = {}) => {
    if (modifiers.disabled) return;
    const values = value ?? [];
    if (modifiers.selected) {
      const selectedIndex = values.findIndex(val => equalDate(new Date(val.date), day));
      values.splice(selectedIndex, 1);
    } else {
      values.push({ date: day });
    }
    onDayChange(values);
  }, [value, onDayChange]);

  return (
    <DayPicker
      firstDayOfWeek={6}
      modifiers={{ today: '' }}
      month={month}
      selectedDays={(value?.map(v => new Date(v.date))) ?? []}
      disabledDays={[
        {
          before: new Date(),
        },
        ...disabledDays.map(d => new Date(d)),
      ]}
      onDayClick={onDayClick()}
      onMonthChange={onMonthChange}
    />
  );
};

SelectDay.propTypes = {
  value: PropTypes.array.isRequired,
  onDayChange: PropTypes.func.isRequired,
  onMonthChange: PropTypes.func,
};
SelectDay.defaultProps = {
  onMonthChange: () => {},
};

export default SelectDay;
