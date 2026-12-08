import { NumericFormat } from 'react-number-format';

const NumericFormatCustom = ({ name, decimalScale, onChange, ref, ...other }) => (
  <NumericFormat
    {...other}
    getInputRef={ref}
    onValueChange={values => {
      onChange({
        target: {
          name: name,
          value: values.value
        }
      });
    }}
    decimalScale={decimalScale}
    thousandSeparator
  />
);

export default NumericFormatCustom;
