import { InputProps } from '@mui/material';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { TextFieldProps } from '@mui/material/TextField/TextField';
import NumericFormatCustom from 'components/general/inputs/NumericFormatCustom';

type Props = TextFieldProps & {
  decimalScale: number;
};

type InputPropsCustom = InputProps & {
  decimalScale: number;
};

const PriceInput = ({ id, label, name, value, size, variant, decimalScale, onBlur, onChange, sx }: Props) => (
  <TextField
    id={id}
    label={label}
    name={name}
    value={value}
    size={size}
    variant={variant}
    onBlur={onBlur}
    onChange={onChange}
    slotProps={{
      input: {
        decimalScale,
        inputComponent: NumericFormatCustom,
        startAdornment: <InputAdornment position="start">&euro;</InputAdornment>,
      } as InputPropsCustom,
    }}
    sx={sx}
  />
);

export default PriceInput;
