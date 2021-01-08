import React from 'react';
import PropTypes from 'prop-types';
import TextField from '@material-ui/core/TextField';
import DatePicker from '@material-ui/lab/DatePicker';

const DatePickerInput = ({ name, label, value, error, disablePast, onBlur, onChange, variant }) => (
  <DatePicker
    name={name}
    label={label}
    value={value}
    error={!!error}
    helperText={error}
    disablePast={disablePast}
    // InputProps={InputProps}
    views={['year', 'month', 'date']}
    onBlur={onBlur}
    onChange={onChange}
    renderInput={(props) => (
      <TextField
        {...props}
        variant={variant}
        helperText=""
      />
    )}
  />
);

DatePickerInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  value: PropTypes.instanceOf(Date),
  error: PropTypes.string,
  disablePast: PropTypes.bool,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  variant: PropTypes.oneOf(['standard', 'outlined', 'filled']),
};

DatePickerInput.defaultProps = {
  label: '',
  value: '',
  error: undefined,
  disablePast: false,
  onBlur: () => {},
  onChange: () => {},
  variant: 'outlined',
};

export default DatePickerInput;
