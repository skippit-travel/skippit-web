import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { now, addDays, getDateRangeInclusive, equalDate, compareAsc } from 'utils/date';
import DayPicker, { DateUtils } from 'react-day-picker';

import 'react-day-picker/lib/style.css';
// import 'scss/general/date/select-day-range.scss';

const InitialState = {
  from: null,
  to: null,
};

function isSelectingFirstDay(from, to, day) {
  const isBeforeFirstDay = from && DateUtils.isDayBefore(day, from);
  const isRangeSelected = from && to;
  return !from || isBeforeFirstDay || isRangeSelected;
}

function containsNonAvailable(nonAvailableDays, from, to) {
  return nonAvailableDays
    .filter(na => compareAsc(na, from) === 1)
    .filter(na => compareAsc(na, to) === -1)
    .length > 0;
}

function validateMaxMin(day, from, min, max) {
  return !(
    day < addDays(from, min - 1) ||	// day clicked should be greater or equal to "from + (min - 1)"
    day > addDays(from, max -1)		// day clicked should be less or equal to "from + (max - 1)"
  );
}

const DayRangeInput = ({ min, max, availableDays, initialValues, onDayChange }) => {
  const [values, setValues] = useState(initialValues);
  const [enteredTo, setEnteredTo] = useState(initialValues?.to); // Keep track of the last day for mouseEnter.
  const [nonAvailableDays, setNonAvailableDays] = useState([]);

  useEffect(() => {
    setNonAvailableDays(
      getDateRangeInclusive(availableDays[0], availableDays[availableDays.length - 1])
        .filter(d => !(availableDays.filter(a => equalDate(d, a)).length > 0))
    );
  }, [availableDays]);

  const handleResetClick = useCallback(() => {
    setValues(InitialState);
    setEnteredTo(null);
  }, []);

  const handleDayClick = useCallback((day, modifiers = {}) => {
    if (modifiers.disabled) return;
    if (values.from && values.to && day >= values.from && day <= values.to) {
      handleResetClick();
      return;
    }
    if (isSelectingFirstDay(values.from, values.to, day)) {
      setValues({
        from: day,
        to: null,
      });
      setEnteredTo(null);
    } else {
      if (containsNonAvailable(nonAvailableDays, values.from, day)) return;
      if (!validateMaxMin(day, values.from, min, max)) return;
      setValues(state => ({
        ...state,
        to: day,
        enteredTo: day,
      }));
      onDayChange({ from: values.from, to: day });
    }
  }, [values, min, max, nonAvailableDays, onDayChange, handleResetClick]);

  const handleDayMouseEnter = useCallback(day => {
    if (!isSelectingFirstDay(values.from, values.to, day)) {
      setEnteredTo(day);
    }
  }, [values]);

  const nowDate = now();
  const month = availableDays[0] > nowDate ? availableDays[0] : nowDate;
  const selectedDays = [values.from, { from: values.from, to: enteredTo }];
  const disabledDays = [
    {
      before: nowDate > availableDays[0] ? nowDate : availableDays[0],
      after: availableDays[availableDays.length - 1],
    },
    ...nonAvailableDays,
  ];

  if (availableDays.length === 0) return null;
  return (
    <DayPicker
      className="Range"
      firstDayOfWeek={6}
      numberOfMonths={2}
      modifiers={{ today: '', start: values.from, end: enteredTo }}
      month={month}
      fromMonth={month}
      toMonth={availableDays[availableDays.length - 1]}
      selectedDays={selectedDays}
      disabledDays={disabledDays}
      onDayClick={handleDayClick}
      onDayMouseEnter={handleDayMouseEnter}
    />
  );
};

DayRangeInput.propTypes = {
  min: PropTypes.number.isRequired,
  max: PropTypes.number.isRequired,
  availableDays: PropTypes.arrayOf(PropTypes.number).isRequired,
  initialValues: PropTypes.objectOf({
    from: PropTypes.instanceOf(Date),
    to: PropTypes.instanceOf(Date),
  }),
  onDayChange: PropTypes.func.isRequired,
};

DayRangeInput.defaultProps = {
  initialValues: {
    from: null,
    to: null,
  },
};

export default DayRangeInput;
