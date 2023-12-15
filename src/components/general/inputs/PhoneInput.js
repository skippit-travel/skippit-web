import PropTypes from 'prop-types';
import ReactPhoneInput from 'react-phone-input-2';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import 'react-phone-input-2/lib/material.css';

const PhoneInput = ({ name, label, placeholder, value, error, defaultCountry, defaultMask, onBlur, onChange, isValid, className }) => (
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
    { error && <FormHelperText id="component-error-text">{error}</FormHelperText> }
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

PhoneInput.defaultProps = {
  label: '',
  value: '',
  defaultMask: '... ... ....',
  defaultCountry: 'gr',
  error: undefined,
  onBlur: () => {},
  onChange: () => {},
  isValid: () => true,
  className: '',
};

export default PhoneInput;
