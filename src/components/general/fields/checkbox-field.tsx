import { ComponentProps } from 'react';
import CheckboxInput from 'components/general/inputs/checkbox-input';
import useFormField from 'components/general/fields/use-form-field';

type Props = Omit<ComponentProps<typeof CheckboxInput>, 'name' | 'value' | 'error'> & { name: string };

const CheckboxField = ({ name, ...props }: Props) => {
  const { field, error } = useFormField<boolean>(name);
  return <CheckboxInput {...field} {...props} error={error} />;
};

export default CheckboxField;
