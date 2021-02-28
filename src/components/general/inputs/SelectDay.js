import PropTypes from 'prop-types';
import { useMemo, useCallback } from 'react';
import DayPicker from 'react-day-picker';
import { now, equalDate } from 'utils/date';
import 'react-day-picker/lib/style.css';

const SelectDay = ({ value, onDayChange, onMonthChange }) => {
  const month = useMemo(() => {
    const currentDate = now();
    if (value?.length > 0) {
      const firstDay = new Date(value[0].date);
      if (firstDay > currentDate) {
        return firstDay;
      }
    }
    return currentDate;
  }, [value]);

  const onDayClick = useCallback(() => (day, modifiers = {}) => {
    if (modifiers.disabled) return;
    const values = value ?? [];
    if (modifiers.selected) {
      const selectedIndex = values.findIndex(val => equalDate(val.date, day));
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
