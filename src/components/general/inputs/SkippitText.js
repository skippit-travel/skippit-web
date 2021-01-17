import PropTypes from 'prop-types';
import Input from '@material-ui/core/OutlinedInput';
import InputLabel from '@material-ui/core/InputLabel';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import PhoneInput from 'react-phone-input-2';

import 'react-phone-input-2/lib/material.css';

const SkippitText = ({
  type, name, label, placeholder, value, error, onBlur, onChange, variant, autoComplete, multiline, className, maxLength, defaultCountry,
}) => (
  <FormControl error={!!error} className={className}>
    {name !== 'phone'
    && (
    <InputLabel htmlFor={name} variant={variant}>
      {label}
    </InputLabel>
    )}
    {name === 'phone' ? (
      <PhoneInput
        value={value}
        onChange={onChange}
        country={defaultCountry || 'gr'}
        inputStyle={{ width: '100%' }}
      />
    ) : (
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
    )}
    { maxLength && <FormHelperText error={false}>{`${value.length}/${maxLength}`}</FormHelperText> }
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
  multiline: PropTypes.bool,
  className: PropTypes.string,
  maxLength: PropTypes.number,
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
  multiline: false,
  className: '',
  maxLength: undefined,
};

export default SkippitText;
