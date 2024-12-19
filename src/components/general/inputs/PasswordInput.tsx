import TextField from '@mui/material/TextField';
import { TextFieldProps } from '@mui/material/TextField/TextField';
import styles from 'components/general/inputs/PasswordInput.module.css';

const PasswordInput = ({
  name,
  label = '',
  placeholder = '',
  value,
  error,
  onBlur = () => {},
  onChange = () => {},
  variant,
  autoComplete,
  className = '',
}: TextFieldProps) => (
  <TextField
    type="password"
    name={name}
    label={label}
    placeholder={placeholder}
    value={value}
    error={!!error}
    helperText={error}
    variant={variant}
    onChange={onChange}
    onBlur={onBlur}
    autoComplete={autoComplete}
    className={`${styles.container} ${className}`}
  />
);

export default PasswordInput;
