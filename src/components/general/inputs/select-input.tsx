import { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import FieldFrame from 'components/general/inputs/field-frame';
import { controlClass } from 'components/general/inputs/control-class';

export type OptionValue = string | number;
export type SelectOption = { value: OptionValue; label: string };

type Props = {
  name: string;
  label?: string;
  placeholder?: string;
  options: SelectOption[];
  value?: OptionValue | null;
  error?: string;
  required?: boolean;
  onChange: (value: OptionValue) => void;
  onBlur?: () => void;
  className?: string;
};

const SelectInput = ({ name, label, placeholder, options, value, error, required, onChange, onBlur, className }: Props) => {
  const errorId = useId();
  const selected = options.find(option => String(option.value) === String(value))?.value ?? '';
  return (
    <FieldFrame label={label} required={required} error={error} errorId={errorId} className={className}>
      <span className="relative flex">
        <select
          name={name}
          value={selected}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onBlur={onBlur}
          onChange={event => {
            const option = options.find(item => String(item.value) === event.target.value);
            if (option) onChange(option.value);
          }}
          className={`${controlClass(Boolean(error))} h-12 cursor-pointer appearance-none pr-10 ${selected === '' ? 'text-muted' : ''}`}
        >
          <option value="" disabled>{placeholder ?? ''}</option>
          {options.map(option => (
            <option key={option.value} value={option.value} className="text-body">{option.label}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
      </span>
    </FieldFrame>
  );
};

export default SelectInput;
