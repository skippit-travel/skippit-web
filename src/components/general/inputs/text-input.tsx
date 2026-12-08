import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Input, { OutlinedInputProps } from '@mui/material/OutlinedInput';
import styles from 'components/general/inputs/text-input.module.scss';

type Props = Omit<OutlinedInputProps, 'variant'> & {
  label: string;
  variant?: 'outlined' | 'filled' | 'standard';
  maxLength?: number;
  error?: string;
};

const TextInput = ({
  type = 'text',
  name,
  label,
  placeholder,
  value,
  defaultValue,
  error,
  onBlur,
  onChange,
  variant = 'outlined',
  autoComplete = '',
  multiline = false,
  maxLength,
  autoFocus,
  className = '',
}: Props) => (
  <FormControl error={!!error} className={className}>
    {label && (
      <InputLabel htmlFor={name} variant={variant}>
        {label}
      </InputLabel>
    )}
    <Input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      defaultValue={defaultValue}
      onBlur={onBlur}
      onChange={onChange}
      label={label}
      autoComplete={autoComplete}
      multiline={multiline}
      inputProps={{
        maxLength,
      }}
      autoFocus={autoFocus}
    />
    {maxLength && <FormHelperText error={false} className={styles.error}>{`${String(value ?? '').length}/${maxLength}`}</FormHelperText>}
    {error && <FormHelperText className={styles.error}>{error}</FormHelperText>}
  </FormControl>
);

export default TextInput;
