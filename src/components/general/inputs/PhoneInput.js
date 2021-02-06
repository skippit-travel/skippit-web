import PropTypes from 'prop-types';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import ReactPhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/material.css';

const PhoneInput = ({ name, label, value, error, onBlur, onChange, defaultCountry, defaultMask, className }) => (
  <FormControl error={!!error} className={className}>
    <ReactPhoneInput
      value={value}
      specialLabel={label}
      onBlur={onBlur}
      onChange={onChange}
      country={defaultCountry}
      defaultMask={defaultMask}
      inputProps={{ name }}
      inputStyle={{ width: '100%' }}
    />
    { error && <FormHelperText id="component-error-text">{error}</FormHelperText> }
  </FormControl>
);

PhoneInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  value: PropTypes.string,
  defaultMask: PropTypes.string,
  defaultCountry: PropTypes.string,
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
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
  className: '',
};

export default PhoneInput;
