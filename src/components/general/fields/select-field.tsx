import { ComponentProps } from 'react';
import SelectInput from 'components/general/inputs/select-input';
import useFormField from 'components/general/fields/use-form-field';

type Props = Omit<ComponentProps<typeof SelectInput>, 'name' | 'value' | 'error'> & { name: string; errorName?: string };

const SelectField = ({ name, errorName, ...props }: Props) => {
  const { field, error } = useFormField<string | number | (string | number)[]>(name, errorName);
  return <SelectInput {...field} {...props} error={error} />;
};

export default SelectField;
