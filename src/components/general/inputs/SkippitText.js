import PropTypes from 'prop-types';
import Input from '@material-ui/core/OutlinedInput';
import InputLabel from '@material-ui/core/InputLabel';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';

const SkippitText = ({
  type, name, label, placeholder, value, error, onBlur, onChange, variant, autoComplete, className,
}) => (
  <FormControl error={!!error} className={className}>
    <InputLabel htmlFor={name} variant={variant}>
      {label}
    </InputLabel>
    <Input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onBlur={onBlur}
      onChange={onChange}
      variant={variant}
      label={label}
      autoComplete={autoComplete}
    />
    { error && <FormHelperText id="component-error-text">{error}</FormHelperText> }
  </FormControl>
);

SkippitText.propTypes = {
  type: PropTypes.string,
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string,
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  variant: PropTypes.string,
  autoComplete: PropTypes.string,
  className: PropTypes.string,
};

SkippitText.defaultProps = {
  type: 'text',
  label: '',
  placeholder: '',
  value: '',
  error: undefined,
  onBlur: () => {},
  onChange: () => {},
  variant: undefined,
  autoComplete: null,
  className: '',
};

export default SkippitText;
