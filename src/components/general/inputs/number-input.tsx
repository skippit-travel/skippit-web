import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { TextFieldProps } from '@mui/material/TextField/TextField';

const NumberField = ({
  ref,
  type = 'number',
  name,
  label,
  placeholder,
  value,
  error,
  helperText,
  onBlur = () => {},
  onChange = () => {},
  variant = 'standard',
  className = '',
}: TextFieldProps) => {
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
      error={error}
      helperText={helperText}
      inputRef={ref}
      slotProps={{
        input: inputProps,
      }}
      onBlur={onBlur}
      onChange={onChange}
      className={className}
      variant={variant}
    />
  );
};

export default NumberField;
