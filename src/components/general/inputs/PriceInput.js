import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import NumericFormatCustom from 'components/general/inputs/NumericFormatCustom';

const PriceInput = ({ id, label, name, value, size, variant, decimalScale, onBlur, onChange, sx }) => (
  <TextField
    id={id}
    label={label}
    name={name}
    value={value}
    size={size}
    variant={variant}
    onBlur={onBlur}
    onChange={onChange}
    InputProps={{
      startAdornment: <InputAdornment position="start">&euro;</InputAdornment>,
      inputComponent: NumericFormatCustom,
      inputProps: { decimalScale },
    }}
    sx={sx}
  />
);

export default PriceInput;
