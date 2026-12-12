import { useId } from 'react';
import useFormField from 'components/general/fields/use-form-field';
import FieldFrame from 'components/general/inputs/field-frame';
import { controlClass } from 'components/general/inputs/control-class';

type Props = {
  name: string;
  label?: string;
  hint?: string;
};

const LinesField = ({ name, label, hint }: Props) => {
  const { field, helpers, error } = useFormField<string[]>(name);
  const errorId = useId();
  return (
    <FieldFrame label={label} error={error} errorId={errorId}>
      <textarea
        name={name}
        rows={3}
        value={(field.value ?? []).join('\n')}
        onChange={event => helpers.setValue(event.target.value.split('\n'))}
        onBlur={field.onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${controlClass(Boolean(error))} py-3`}
      />
      {hint && <span className="font-sans text-sm text-muted">{hint}</span>}
    </FieldFrame>
  );
};

export default LinesField;
