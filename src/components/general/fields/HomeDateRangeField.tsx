import { useFormikContext } from 'formik';
import { Dispatch, SetStateAction } from 'react';
import BorderSpacer from 'components/general/BorderSpacer';
import DateRangeInput, { DateRange, DateRangePosition } from 'components/general/inputs/DateRangeInput';
import styles from 'components/general/fields/HomeDateRangeField.module.scss';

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

const HomeDateRangeField = ({ startName, endName, startLabel, endLabel, onChange, ...props }: Props) => {
  const form = useFormikContext<Record<string, Date | string | null>>();
  const toDate = (value: Date | string | null) => (value ? new Date(value) : null);
  return (
    <DateRangeInput
      {...props}
      value={[toDate(form.values[startName]), toDate(form.values[endName])]}
      labels={{ start: startLabel, end: endLabel }}
      names={{ start: startName, end: endName }}
      shrinkLabel={false}
      separator={<BorderSpacer hideOnMobile className={styles.separator} />}
      className={styles.root}
      fieldClassName={styles.textField}
      onChange={([start, end]) => {
        form.setFieldValue(startName, start);
        form.setFieldValue(endName, end);
        onChange?.([start, end]);
      }}
    />
  );
};

export default HomeDateRangeField;
