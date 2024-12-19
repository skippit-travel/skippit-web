import { useState } from 'react';
import { DatePicker, DatePickerProps } from '@mui/x-date-pickers/DatePicker';
import styles from 'components/general/inputs/DatePickerInput.module.css';

type Props = DatePickerProps<string | Date> & {
  error?: string;
  variant?: 'outlined' | 'standard' | 'filled';
};

const DatePickerInput = ({
  name,
  label = '',
  value = '',
  error,
  openTo,
  maxDate,
  disablePast = false,
  onChange = () => {},
  variant = 'outlined',
}: Props) => {
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  return (
    <DatePicker
      name={name}
      label={label}
      value={value}
      maxDate={maxDate}
      disablePast={disablePast}
      format="dd-MM-yyyy"
      openTo={openTo}
      open={datePickerOpen}
      onChange={onChange}
      onOpen={() => setDatePickerOpen(true)}
      onClose={() => setDatePickerOpen(false)}
      slotProps={{
        textField: {
          variant,
          error: !!error,
          helperText: error,
          onClick: () => setDatePickerOpen(true),
          onKeyDown: () => setDatePickerOpen(true),
        },
      }}
      className={styles.root}
    />
  );
};

export default DatePickerInput;
