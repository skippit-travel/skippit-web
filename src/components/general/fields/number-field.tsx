import { ComponentProps } from 'react';
import NumberInput from 'components/general/inputs/number-input';
import useFormField from 'components/general/fields/use-form-field';

type Props = Omit<ComponentProps<typeof NumberInput>, 'name' | 'value' | 'error'> & { name: string };

const NumberField = ({ name, ...props }: Props) => {
  const { field, error } = useFormField<number | ''>(name);
  return <NumberInput {...field} {...props} error={Boolean(error)} helperText={error} />;
};

export default NumberField;
