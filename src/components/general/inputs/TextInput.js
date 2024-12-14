import PropTypes from 'prop-types';
import Input from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import styles from 'components/general/inputs/TextInput.module.css';

const TextInput = ({ type, name, label, placeholder, value, defaultValue, error, onBlur, onChange, variant, autoComplete, multiline, maxLength, autoFocus, className }) => (
  <FormControl error={!!error} className={className}>
    {label && (
      <InputLabel htmlFor={name} variant={variant}>
        {label}
      </InputLabel>
    )}
    <Input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      defaultValue={defaultValue}
      onBlur={onBlur}
      onChange={onChange}
      variant={variant}
      label={label}
      autoComplete={autoComplete}
      multiline={multiline}
      inputProps={{
        maxLength,
      }}
      autoFocus={autoFocus}
    />
    {maxLength && <FormHelperText error={false} className={styles.error}>{`${value.length}/${maxLength}`}</FormHelperText>}
    {error && <FormHelperText className={styles.error}>{error}</FormHelperText>}
  </FormControl>
);

TextInput.propTypes = {
  type: PropTypes.string,
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string,
  defaultValue: PropTypes.string,
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  variant: PropTypes.string,
  autoComplete: PropTypes.string,
  multiline: PropTypes.bool,
  maxLength: PropTypes.number,
  autoFocus: PropTypes.bool,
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
  autoFocus : false,
  className: '',
};

export default TextInput;
