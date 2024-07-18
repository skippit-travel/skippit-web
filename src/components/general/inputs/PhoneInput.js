import PropTypes from 'prop-types';
import ReactPhoneInput from 'react-phone-input-2';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import 'react-phone-input-2/lib/material.css';
import styles from 'components/general/inputs/PhoneInput.module.css';

const PhoneInput = ({
  name,
  label = '',
  placeholder,
  value = '',
  error,
  defaultCountry = 'gr',
  defaultMask = '... ... ....',
  onBlur = () => {},
  onChange = () => {},
  isValid = () => true,
  className = '',
}) => (
  <FormControl error={!!error} className={className}>
    <ReactPhoneInput
      value={value}
      specialLabel={label}
      placeholder={placeholder}
      onBlur={onBlur}
      onChange={onChange}
      country={defaultCountry}
      defaultMask={defaultMask}
      inputProps={{ name }}
      inputStyle={{ width: '100%' }}
      isValid={isValid}
    />
    {error && <FormHelperText className={styles.error}>{error}</FormHelperText>}
  </FormControl>
);

PhoneInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string,
  defaultMask: PropTypes.string,
  defaultCountry: PropTypes.string,
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  isValid: PropTypes.func,
  className: PropTypes.string,
};

export default PhoneInput;
