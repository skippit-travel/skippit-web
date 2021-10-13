import PropTypes from 'prop-types';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import TextField from '@mui/material/TextField';

const PasswordInput = ({
  name, label, placeholder, value, error, onBlur, onChange, variant, autoComplete, className,
}) => (
  <FormControl error={!!error} className={className}>
    <TextField
      type="password"
      name={name}
      label={label}
      placeholder={placeholder}
      value={value}
      error={!!error}
      variant={variant}
      onChange={onChange}
      onBlur={onBlur}
      autoComplete={autoComplete}
    />
    {error && <FormHelperText className="u-color-problem">{error}</FormHelperText>}
  </FormControl>
);

PasswordInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string.isRequired,
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  variant: PropTypes.string,
  autoComplete: PropTypes.string,
  className: PropTypes.string,
};

PasswordInput.defaultProps = {
  label: '',
  placeholder: '',
  error: undefined,
  onBlur: () => {},
  onChange: () => {},
  variant: undefined,
  autoComplete: null,
  className: '',
};

export default PasswordInput;
