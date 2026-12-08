import { Dispatch, SetStateAction } from 'react';
import BorderSpacer from 'components/general/border-spacer';
import DateRangeInput, { DateRange, DateRangePosition } from 'components/general/inputs/date-range-input';
import useFormField from 'components/general/fields/use-form-field';
import styles from 'components/general/fields/home-date-range-field.module.scss';

type Props = {
  startName: string;
  endName: string;
  startLabel?: string;
  endLabel?: string;
  open: DateRangePosition | null;
  onOpenChange: Dispatch<SetStateAction<DateRangePosition | null>>;
  onChange?: (value: DateRange) => void;
  disablePast?: boolean;
};

const toDate = (value: Date | string | null) => (value ? new Date(value) : null);

const HomeDateRangeField = ({ startName, endName, startLabel, endLabel, onChange, ...props }: Props) => {
  const start = useFormField<Date | string | null>(startName);
  const end = useFormField<Date | string | null>(endName);
  return (
    <DateRangeInput
      {...props}
      value={[toDate(start.field.value), toDate(end.field.value)]}
      labels={{ start: startLabel, end: endLabel }}
      names={{ start: startName, end: endName }}
      shrinkLabel={false}
      separator={<BorderSpacer hideOnMobile className={styles.separator} />}
      className={styles.root}
      fieldClassName={styles.textField}
      onChange={([startDate, endDate]) => {
        start.helpers.setValue(startDate);
        end.helpers.setValue(endDate);
        onChange?.([startDate, endDate]);
      }}
    />
  );
};

export default HomeDateRangeField;
