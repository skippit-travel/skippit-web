import PropTypes from 'prop-types';
import Input from '@material-ui/core/OutlinedInput';
import InputLabel from '@material-ui/core/InputLabel';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';

const TextInput = ({
  type, name, label, placeholder, value, error, onBlur, onChange, variant, autoComplete, multiline, maxLength, className,
}) => (
  <FormControl error={!!error} className={className}>
    {
      label && (
        <InputLabel htmlFor={name} variant={variant}>
          {label}
        </InputLabel>
      )
    }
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
      multiline={multiline}
      inputProps={{
        maxLength,
      }}
    />
    { maxLength && <FormHelperText error={false}>{`${value.length}/${maxLength}`}</FormHelperText> }
    { error && <FormHelperText id="component-error-text">{error}</FormHelperText> }
  </FormControl>
);

TextInput.propTypes = {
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
  multiline: PropTypes.bool,
  maxLength: PropTypes.number,
  className: PropTypes.string,
};

TextInput.defaultProps = {
  type: 'text',
  label: undefined,
  placeholder: undefined,
  value: '',
  error: undefined,
  onBlur: () => {},
  onChange: () => {},
  variant: 'outlined',
  autoComplete: null,
  multiline: false,
  maxLength: undefined,
  className: '',
};

export default TextInput;
