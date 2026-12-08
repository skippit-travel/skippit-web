import { ComponentProps } from 'react';
import DateRangeInput from 'components/general/inputs/date-range-input';
import useFormField from 'components/general/fields/use-form-field';

type Props = Omit<ComponentProps<typeof DateRangeInput>, 'value' | 'onChange' | 'labels' | 'names' | 'errors'> & {
  startName: string;
  endName: string;
  startLabel?: string;
  endLabel?: string;
};

const toDate = (value: Date | string | null) => (value ? new Date(value) : null);

const DateRangeField = ({ startName, endName, startLabel, endLabel, ...props }: Props) => {
  const start = useFormField<Date | string | null>(startName);
  const end = useFormField<Date | string | null>(endName);
  return (
    <DateRangeInput
      {...props}
      labels={{ start: startLabel, end: endLabel }}
      names={{ start: startName, end: endName }}
      errors={{ start: start.error, end: end.error }}
      value={[toDate(start.field.value), toDate(end.field.value)]}
      onChange={([startDate, endDate]) => {
        start.helpers.setValue(startDate);
        end.helpers.setValue(endDate);
        start.helpers.setTouched(true, false);
        end.helpers.setTouched(true, false);
      }}
    />
  );
};

export default DateRangeField;
