import PropTypes from 'prop-types';
import TextField from '@mui/material/TextField';
import DatePicker from '@mui/lab/DatePicker';

const DatePickerInput = ({ name, label, value, error, openTo,maxDate, disablePast, onBlur, onChange, variant }) => (
  <DatePicker
    name={name}
    label={label}
    value={value}
    error={!!error}
    helperText={error}
    maxDate={maxDate}
    disablePast={disablePast}
    // InputProps={InputProps}
    onBlur={onBlur}
    onChange={onChange}
    openTo={openTo}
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
