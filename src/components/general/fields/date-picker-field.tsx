import { ComponentProps } from 'react';
import DatePickerInput from 'components/general/inputs/date-picker-input';
import useFormField from 'components/general/fields/use-form-field';

type Props = Omit<ComponentProps<typeof DatePickerInput>, 'name' | 'value' | 'error' | 'onChange'> & { name: string };

const DatePickerField = ({ name, ...props }: Props) => {
  const { field, helpers, error } = useFormField<Date | string | null>(name);
  const value = field.value ? new Date(field.value) : null;
  return <DatePickerInput {...props} name={name} value={value} onChange={date => helpers.setValue(date)} error={error} />;
};

export default DatePickerField;
