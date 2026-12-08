import { FieldValidator } from 'formik';
import MuiTextField, { TextFieldProps } from '@mui/material/TextField';
import useFormField from 'components/general/fields/use-form-field';
import styles from 'components/general/fields/text-field.module.scss';

type Props = Omit<TextFieldProps, 'name' | 'value' | 'error'> & { name: string; validate?: FieldValidator };

const TextField = ({ name, validate, className = '', ...props }: Props) => {
  const { field, error } = useFormField<string>(name, name, validate);
  return (
    <MuiTextField
      {...field}
      value={field.value ?? ''}
      {...props}
      error={Boolean(error)}
      helperText={error ?? props.helperText}
      className={`${styles.root} ${className}`}
    />
  );
};

export default TextField;
