import PropTypes from 'prop-types';
import Input from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import styles from 'components/general/inputs/TextInput.module.css';

const TextInput = ({ type, name, label, placeholder, value, error, onBlur, onChange, variant, autoComplete, multiline, maxLength, className }) => (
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
