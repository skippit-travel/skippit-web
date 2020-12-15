import PropTypes from 'prop-types';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import TextField from '@material-ui/core/TextField';

const SkippitPassword = ({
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

SkippitPassword.propTypes = {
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

SkippitPassword.defaultProps = {
  label: '',
  placeholder: '',
  error: undefined,
  onBlur: () => {},
  onChange: () => {},
  variant: undefined,
  autoComplete: null,
  className: '',
};

export default SkippitPassword;
