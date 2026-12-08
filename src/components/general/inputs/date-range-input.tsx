import { Dispatch, ReactNode, SetStateAction, useState } from 'react';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';
import { isBefore } from 'utils/date';
import styles from 'components/general/inputs/date-range-input.module.scss';

export type DateRange = [Date | null, Date | null];
export type DateRangePosition = 'start' | 'end';

type Props = {
  value: DateRange;
  open: DateRangePosition | null;
  onOpenChange: Dispatch<SetStateAction<DateRangePosition | null>>;
  onChange: (value: DateRange) => void;
  labels?: { start?: string; end?: string };
  names?: { start?: string; end?: string };
  errors?: { start?: string; end?: string };
  disablePast?: boolean;
  shouldDisableDate?: (day: Date) => boolean;
  markAvailableDays?: boolean;
  variant?: 'standard' | 'outlined' | 'filled';
  dialog?: boolean;
  shrinkLabel?: boolean;
  separator?: ReactNode;
  className?: string;
  fieldClassName?: string;
};

const DateRangeInput = ({
  value: [start, end],
  open,
  onOpenChange,
  onChange,
  labels = {},
  names = {},
  errors = {},
  disablePast = false,
  shouldDisableDate,
  markAvailableDays = false,
  variant = 'outlined',
  dialog = false,
  shrinkLabel,
  separator,
  className = '',
  fieldClassName = '',
}: Props) => {
  const Picker = dialog ? MobileDatePicker : DatePicker;
  const [pickedStart, setPickedStart] = useState<Date | null>(null);
  const endMinDate = start ?? pickedStart ?? undefined;
  const closeIf = (position: DateRangePosition) => () => onOpenChange(current => (current === position ? null : current));
  const field = (position: DateRangePosition) => {
    const toggle = () => onOpenChange(current => (current === position ? null : position));
    return {
      textField: {
        name: names[position],
        variant,
        error: Boolean(errors[position]),
        helperText: errors[position],
        className: `${styles.textField} ${fieldClassName}`,
        InputLabelProps: shrinkLabel === undefined ? undefined : { shrink: shrinkLabel },
        onClick: toggle,
      },
      day: { className: markAvailableDays ? styles.markedDay : undefined },
    };
  };

  return (
    <div className={`${styles.root} ${className}`}>
      <Picker
        value={start}
        label={labels.start}
        format="dd-MM-yyyy"
        open={open === 'start'}
        closeOnSelect
        disableOpenPicker
        disablePast={disablePast}
        shouldDisableDate={shouldDisableDate}
        onOpen={() => onOpenChange('start')}
        onClose={closeIf('start')}
        onChange={day => {
          setPickedStart(day);
          onChange([day, day && end && isBefore(end, day) ? null : end]);
        }}
        onAccept={day => day && onOpenChange('end')}
        slotProps={field('start')}
      />
      {separator}
      <Picker
        value={end}
        label={labels.end}
        format="dd-MM-yyyy"
        open={open === 'end'}
        closeOnSelect
        disableOpenPicker
        disablePast={disablePast}
        minDate={endMinDate}
        referenceDate={endMinDate}
        shouldDisableDate={shouldDisableDate}
        onOpen={() => onOpenChange('end')}
        onClose={closeIf('end')}
        onChange={day => onChange([start, day])}
        slotProps={field('end')}
      />
    </div>
  );
};

export default DateRangeInput;
