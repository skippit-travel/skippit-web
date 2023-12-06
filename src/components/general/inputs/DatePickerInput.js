import PropTypes from 'prop-types';
import { useState } from 'react';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

const DatePickerInput = ({
  name,
  label,
  value,
  error,
  openTo,
  maxDate,
  disablePast,
  onBlur,
  onChange,
  variant,
}) => {
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  return (
    <DatePicker
      name={name}
      label={label}
      value={value}
      maxDate={maxDate}
      disablePast={disablePast}
      format="dd/MM/yyyy"
      openTo={openTo}
      open={datePickerOpen}
      onBlur={onBlur}
      onChange={onChange}
      onOpen={() => setDatePickerOpen(true)}
      onClose={() => setDatePickerOpen(false)}
      slotProps={{
        textField: {
          variant,
          error: !!error,
          helperText: error,
          onClick: () => setDatePickerOpen(true),
          onKeyDown: () => setDatePickerOpen(true)
        }
      }}
    />
  );
};

DatePickerInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  value: PropTypes.instanceOf(Date),
  error: PropTypes.string,
  openTo: PropTypes.string,
  maxDate: PropTypes.object,
  disablePast: PropTypes.bool,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  variant: PropTypes.oneOf(["standard", "outlined", "filled"]),
};

DatePickerInput.defaultProps = {
  label: "",
  value: "",
  error: undefined,
  disablePast: false,
  onBlur: () => {},
  onChange: () => {},
  variant: "outlined",
};

export default DatePickerInput;
