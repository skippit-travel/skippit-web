import { ComponentProps } from 'react';
import { CountryData } from 'react-phone-input-2';
import PhoneInput from 'components/general/inputs/phone-input';
import useFormField from 'components/general/fields/use-form-field';

type Phone = { value: string; rawValue: string; dialCode: string; country: CountryData };
type Props = Omit<ComponentProps<typeof PhoneInput>, 'name' | 'value' | 'error' | 'onChange' | 'onBlur' | 'isValid'> & { name: string };

const PhoneField = ({ name, ...props }: Props) => {
  const { field, helpers, error } = useFormField<Phone | null>(name);
  return (
    <PhoneInput
      {...props}
      name={name}
      value={field.value?.value}
      error={error}
      isValid={() => !error}
      onBlur={() => helpers.setTouched(true)}
      onChange={(value, country) =>
        helpers.setValue({ value, rawValue: value.slice(country.dialCode.length), dialCode: country.dialCode, country })
      }
    />
  );
};

export default PhoneField;
