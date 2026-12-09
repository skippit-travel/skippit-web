import { useId } from 'react';
import ReactPhoneInput, { CountryData } from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import FieldFrame from 'components/general/inputs/field-frame';

type Props = {
  name: string;
  label?: string;
  value?: string;
  error?: string;
  required?: boolean;
  defaultCountry?: string;
  onBlur?: () => void;
  onChange: (value: string, country: CountryData) => void;
  className?: string;
};

const PhoneInput = ({ name, label, value = '', error, required, defaultCountry = 'gr', onBlur, onChange, className }: Props) => {
  const errorId = useId();
  return (
    <FieldFrame label={label} required={required} error={error} errorId={errorId} className={className}>
      <ReactPhoneInput
        value={value}
        specialLabel=""
        country={defaultCountry}
        defaultMask="... ... ...."
        onBlur={onBlur}
        onChange={(phone, country) => 'dialCode' in country && onChange(phone, country)}
        inputProps={{ name, required, 'aria-invalid': Boolean(error), 'aria-describedby': error ? errorId : undefined }}
        containerClass="!font-sans"
        inputClass={`!h-12 !w-full !rounded-control !border !bg-white !pl-14 !font-sans !text-base !text-body focus:!border-primary focus:!ring-3 focus:!ring-primary/20 ${error ? '!border-danger' : '!border-line'}`}
        buttonClass={`!rounded-l-control !border !bg-tint ${error ? '!border-danger' : '!border-line'}`}
        dropdownClass="!rounded-control !font-sans !text-[15px] !shadow-raised"
      />
    </FieldFrame>
  );
};

export default PhoneInput;
