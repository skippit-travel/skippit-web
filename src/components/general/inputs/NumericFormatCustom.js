import { forwardRef } from 'react';
import { NumericFormat } from 'react-number-format';

const NumericFormatCustom = forwardRef(({ name, decimalScale, onChange, ...other }, ref) => {
  const format = Intl.NumberFormat('el-GR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return (
    <NumericFormat
      {...other}
      format={format}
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
      // isNumericString
    />
  );
});

NumericFormatCustom.displayName = 'NumericFormatCustom';
export default NumericFormatCustom;
