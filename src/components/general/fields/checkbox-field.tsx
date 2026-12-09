import { ReactNode, useId } from 'react';
import useFormField from 'components/general/fields/use-form-field';

type Props = {
  name: string;
  label: ReactNode;
  className?: string;
};

const CheckboxField = ({ name, label, className = '' }: Props) => {
  const { field, error } = useFormField<boolean>(name);
  const errorId = useId();
  return (
    <div className={className}>
      <label className="flex cursor-pointer items-start gap-2.5 font-sans text-[15px] text-body">
        <input
          type="checkbox"
          name={field.name}
          checked={field.value ?? false}
          onChange={field.onChange}
          onBlur={field.onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="m-0 mt-0.5 size-[18px] shrink-0 cursor-pointer accent-primary"
        />
        <span>{label}</span>
      </label>
      {error && <p id={errorId} className="m-0 mt-1.5 font-sans text-sm text-danger">{error}</p>}
    </div>
  );
};

export default CheckboxField;
