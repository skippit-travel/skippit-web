import PropTypes from 'prop-types';
import { useState } from 'react';
import TextField from '@mui/material/TextField';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import CalendarToday from '@mui/icons-material/CalendarToday';
import styled from 'styled-components';

const TextFieldSC = styled(TextField)`
  .MuiInputBase-input {
    caret-color: transparent;
    cursor: pointer;
  }
`;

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
  inputProps,
}) => {
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  return (
    <DatePicker
      name={name}
      label={label}
      value={value}
      error={!!error}
      helperText={error}
      maxDate={maxDate}
      disablePast={disablePast}
      onBlur={onBlur}
      onChange={onChange}
      openTo={openTo}
      open={datePickerOpen}
      onClose={() => setDatePickerOpen(false)}
      renderInput={(props) => (
        <TextFieldSC
          {...props}
          variant={variant}
          helperText=""
          InputProps={{
            ...inputProps,
            endAdornment: <CalendarToday />,
            onClick: () => setDatePickerOpen(true),
          }}
        />
      )}
    />
  );
};

DatePickerInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  value: PropTypes.instanceOf(Date),
  error: PropTypes.string,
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
