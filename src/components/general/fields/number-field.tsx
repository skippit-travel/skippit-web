import { useId } from 'react';
import useFormField from 'components/general/fields/use-form-field';
import FieldFrame from 'components/general/inputs/field-frame';
import { controlClass } from 'components/general/inputs/control-class';

type Props = {
  name: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
  min?: number;
  max?: number;
  step?: number | 'any';
  className?: string;
};

const NumberField = ({ name, label, required, className, ...props }: Props) => {
  const { field, error } = useFormField<number | ''>(name);
  const errorId = useId();
  return (
    <FieldFrame label={label} required={required} error={error} errorId={errorId} className={className}>
      <input
        {...field}
        {...props}
        type="number"
        value={field.value ?? ''}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${controlClass(Boolean(error))} h-12`}
      />
    </FieldFrame>
  );
};

export default NumberField;
