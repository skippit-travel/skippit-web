import PropTypes from 'prop-types';
import { useCallback } from 'react';
import { DayPicker } from 'react-day-picker';
import { nowNoTime, equalDateNoTime, format } from 'utils/date';
import 'react-day-picker/dist/style.css';

const SelectDay = ({ value, month, defaultMonth, disabledDays, onDayChange, onMonthChange }) => {

  const onDayClick = useCallback(() => (day, modifiers = {}) => {
    if (modifiers.disabled) return;
    const values = value ?? [];
    if (modifiers.selected) {
      const selectedIndex = values.findIndex(date => equalDateNoTime(new Date(date), day));
      values.splice(selectedIndex, 1);
    } else {
      values.push(format(day, 'yyyy-MM-dd'));
    }
    onDayChange(values);
  }, [value, onDayChange]);

  return (
    <DayPicker
      firstDayOfWeek={6}
      modifiers={{ today: '' }}
      month={month ?? nowNoTime()}
      defaultMonth={defaultMonth}
      selected={(value?.map(date => new Date(date))) ?? []}
      disabled={[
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
  month: PropTypes.object,
  onDayChange: PropTypes.func.isRequired,
  onMonthChange: PropTypes.func,
};
SelectDay.defaultProps = {
  onMonthChange: () => {},
};

export default SelectDay;
