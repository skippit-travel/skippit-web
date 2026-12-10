import DatePickerInput from 'components/general/inputs/date-picker-input';
import useFormField from 'components/general/fields/use-form-field';

type Props = { name: string; label?: string; placeholder?: string; maxDate?: Date; required?: boolean; className?: string };

const DatePickerField = ({ name, ...props }: Props) => {
  const { field, helpers, error } = useFormField<string | null>(name);
  return <DatePickerInput {...props} name={name} value={field.value} onChange={date => helpers.setValue(date)} error={error} />;
};

export default DatePickerField;
