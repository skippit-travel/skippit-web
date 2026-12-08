import { InputBaseComponentProps } from '@mui/material/InputBase';
import { NumericFormat } from 'react-number-format';

type Props = Omit<InputBaseComponentProps, 'defaultValue' | 'value' | 'type'> & {
  value?: string | number;
  decimalScale?: number;
};

const NumericFormatCustom = ({ name, decimalScale, onChange, ref, ...other }: Props) => (
  <NumericFormat
    {...other}
    getInputRef={ref}
    onValueChange={values => onChange?.({ target: { name, value: values.value } })}
    decimalScale={decimalScale}
    thousandSeparator
  />
);

export default NumericFormatCustom;
