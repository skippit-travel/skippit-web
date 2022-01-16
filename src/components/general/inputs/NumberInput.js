import PropTypes from 'prop-types';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

const NumberField = ({ type, name, label, placeholder, value, error, onBlur, onChange, variant, className }) => {
  let inputProps = {};
  if (type === 'currency') {
    inputProps = {
      startAdornment: <InputAdornment position="start">&euro;</InputAdornment>,
    };
  }
  return (
    <TextField
      id={name}
      name={name}
      label={label}
      placeholder={placeholder}
      value={value}
      type="number"
      error={!!error}
      helperText={error}
      InputProps={inputProps}
      onBlur={onBlur}
      onChange={onChange}
      className={className}
      variant={variant}
    />
  );
};

NumberField.propTypes = {
  type: PropTypes.string,
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  variant: PropTypes.oneOf(['standard', 'outlined', 'filled']),
  className: PropTypes.string,
};

NumberField.defaultProps = {
  label: undefined,
  type: 'number',
  error: undefined,
  onBlur: () => {},
  onChange: () => {},
  variant: 'standard',
  className: '',
};

export default NumberField;
