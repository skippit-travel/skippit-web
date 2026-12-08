import ReactPhoneInput, { CountryData } from 'react-phone-input-2';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import 'react-phone-input-2/lib/material.css';
import styles from 'components/general/inputs/phone-input.module.scss';

type Props = {
  name: string;
  label?: string;
  placeholder?: string;
  value?: string;
  defaultMask?: string;
  defaultCountry?: string;
  error?: string;
  isValid?: () => boolean;
  onBlur?: () => void;
  onChange?: (value: string, country: CountryData) => void;
  className?: string;
};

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
}: Props) => (
  <FormControl error={!!error} className={className}>
    <ReactPhoneInput
      value={value}
      specialLabel={label}
      placeholder={placeholder}
      onBlur={onBlur}
      onChange={(phone, country) => 'dialCode' in country && onChange(phone, country)}
      country={defaultCountry}
      defaultMask={defaultMask}
      inputProps={{ name }}
      inputStyle={{ width: '100%' }}
      isValid={isValid}
    />
    {error && <FormHelperText className={styles.error}>{error}</FormHelperText>}
  </FormControl>
);

export default PhoneInput;
