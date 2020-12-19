import React from 'react';
import PropTypes from 'prop-types';
import { DatePicker } from '@material-ui/pickers';

const DatePickerInput = ({ name, label, value, error, onBlur, onChange, variant, inputVariant, ...props }) => (
  <DatePicker
    name={name}
    label={label}
    value={value}
    placeholder="dd/MM/yyyy"
    error={!!error}
    helperText={error}
    format="dd/MM/yyyy"
    variant={variant}
    onBlur={onBlur}
    onChange={onChange}
    inputVariant={inputVariant}
    {...props}
  />
);

DatePickerInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  value: PropTypes.instanceOf(Date),
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  variant: PropTypes.string,
  inputVariant: PropTypes.string,
};

DatePickerInput.defaultProps = {
  label: '',
  value: '',
  error: undefined,
  onBlur: () => {},
  onChange: () => {},
  variant: undefined,
  inputVariant: 'outlined',
};

export default DatePickerInput;
