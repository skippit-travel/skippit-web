import { ChangeEvent } from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

type Props = {
  type?: string,
  name: string,
  label?: string,
  placeholder?: string,
  value: string | number,
  error?: string,
  onBlur?: () => void,
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void,
  variant?: 'standard' | 'outlined' | 'filled',
  className?: string
}

const NumberField = ({
  type = 'number',
  name,
  label,
  placeholder,
  value,
  error,
  onBlur = () => {},
  onChange = () => {},
  variant = 'standard',
  className = ''
}: Props) => {
  let inputProps = {};
  if (type === 'currency') {
    inputProps = {
      startAdornment: <InputAdornment position="start">&euro;</InputAdornment>,
    };
  }
  return (
    <TextField
      id={name}
      name={name}
      label={label}
      placeholder={placeholder}
      value={value}
      type="number"
      error={!!error}
      helperText={error}
      slotProps={{
        input: inputProps
      }}
      onBlur={onBlur}
      onChange={onChange}
      className={className}
      variant={variant}
    />
  );
};

export default NumberField;
