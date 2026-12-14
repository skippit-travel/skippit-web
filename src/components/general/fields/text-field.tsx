import { useId } from 'react';
import { FieldValidator } from 'formik';
import useFormField from 'components/general/fields/use-form-field';
import FieldFrame from 'components/general/inputs/field-frame';
import { controlClass } from 'components/general/inputs/control-class';

type Props = {
  name: string;
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'time';
  autoComplete?: string;
  autoFocus?: boolean;
  required?: boolean;
  maxLength?: number;
  multiline?: boolean;
  minRows?: number;
  validate?: FieldValidator;
  className?: string;
};

const TextField = ({ name, label, required, multiline, minRows, validate, className, ...props }: Props) => {
  const { field, error } = useFormField<string>(name, name, validate);
  const errorId = useId();
  const controlProps = {
    ...field,
    ...props,
    value: field.value ?? '',
    required,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
  };
  return (
    <FieldFrame label={label} required={required} error={error} errorId={errorId} className={className}>
      {multiline
        ? <textarea {...controlProps} rows={minRows} className={`${controlClass(Boolean(error))} py-3`} />
        : <input {...controlProps} className={`${controlClass(Boolean(error))} h-12`} />}
    </FieldFrame>
  );
};

export default TextField;
