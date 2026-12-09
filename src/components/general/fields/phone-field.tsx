import { CountryData } from 'react-phone-input-2';
import PhoneInput from 'components/general/inputs/phone-input';
import useFormField from 'components/general/fields/use-form-field';

type Phone = { value: string; rawValue: string; dialCode: string; country: CountryData };
type Props = { name: string; label?: string; required?: boolean; className?: string };

const PhoneField = ({ name, ...props }: Props) => {
  const { field, helpers, error } = useFormField<Phone | null>(name);
  return (
    <PhoneInput
      {...props}
      name={name}
      value={field.value?.value}
      error={error}
      onBlur={() => helpers.setTouched(true)}
      onChange={(value, country) =>
        helpers.setValue({ value, rawValue: value.slice(country.dialCode.length), dialCode: country.dialCode, country })
      }
    />
  );
};

export default PhoneField;
