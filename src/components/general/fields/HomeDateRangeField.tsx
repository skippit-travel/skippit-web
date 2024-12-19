import { Field } from 'formik';
import HomeDateRangeInput from 'components/general/inputs/HomeDateRangeInput';
import { DateRangePickerProps } from '@mui/x-date-pickers-pro/DateRangePicker/DateRangePicker.types';

type Props = DateRangePickerProps<string | Date> & {
  startName: string;
  endName: string;
  field: any;
  form: any;
  setValues: any;
  onClose: any;
};

const FormikDateRange = ({ startName, endName, field, form, setValues, ...props }: Props) => {
  const valueStart = form.values[startName] ? new Date(form.values[startName]) : null;
  const valueEnd = form.values[endName] ? new Date(form.values[endName]) : null;
  return (
    <HomeDateRangeInput
      {...field}
      {...props}
      startName={startName}
      endName={endName}
      value={[valueStart, valueEnd]}
      onChange={([startValue, endValue]) => {
        form.setFieldTouched(startName, true);
        form.setFieldTouched(endName, true);
        form.setFieldValue(startName, startValue);
        form.setFieldValue(endName, endValue);
        setValues({ from: startValue, to: endValue });
      }}
    />
  );
};

const DateRangeField = (props: any) => <Field component={FormikDateRange} {...props} />;
export default DateRangeField;
