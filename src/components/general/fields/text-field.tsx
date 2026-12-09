import { useId } from 'react';
import { FieldValidator } from 'formik';
import useFormField from 'components/general/fields/use-form-field';

type Props = {
  name: string;
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password';
  autoComplete?: string;
  autoFocus?: boolean;
  required?: boolean;
  maxLength?: number;
  multiline?: boolean;
  minRows?: number;
  validate?: FieldValidator;
  className?: string;
};

const TextField = ({ name, label, required, multiline, minRows, validate, className = '', ...props }: Props) => {
  const { field, error } = useFormField<string>(name, name, validate);
  const errorId = useId();
  const controlProps = {
    ...field,
    ...props,
    value: field.value ?? '',
    required,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    className: `w-full rounded-control border bg-white px-3.5 font-sans text-base text-body outline-none placeholder:text-muted focus:border-primary focus:ring-3 focus:ring-primary/20 ${error ? 'border-danger' : 'border-line'}`,
  };
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <span className="font-sans text-sm font-medium text-ink">
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </span>
      )}
      {multiline
        ? <textarea {...controlProps} rows={minRows} className={`${controlProps.className} py-3`} />
        : <input {...controlProps} className={`${controlProps.className} h-12`} />}
      {error && <span id={errorId} className="font-sans text-sm text-danger">{error}</span>}
    </label>
  );
};

export default TextField;
