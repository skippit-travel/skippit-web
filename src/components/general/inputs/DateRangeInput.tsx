import TextField from '@mui/material/TextField';
import { TextFieldProps } from '@mui/material/TextField/TextField';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';
import { DateRange, DateRangeValidationError, PickerChangeHandlerContext } from '@mui/x-date-pickers-pro';
import styles from 'components/general/inputs/DateRangeInput.module.css';

type TextFieldPropsCustom = TextFieldProps & {
  ownerState: {
    position: 'start' | 'end';
    value: [Date | null, Date | null];
  };
};

const TextFieldInput = (props: TextFieldPropsCustom) => {
  let value: unknown = '';
  if ( // Check if there is a value for start or end. if yes set the value else leave it undefined
    (props.ownerState.position === 'start' && props.ownerState.value[0] !== null) ||
    (props.ownerState.position === 'end' && props.ownerState.value[1] !== null)
  ) {
    value = props.value;
  }
  return (
    <TextField
      {...props}
      value={value}
      className={styles.textField}
    />
  )
};


type Props = {
  open: boolean;
  value: [Date | null, Date | null];
  labels: {
    start?: string;
    end?: string;
  };
  errors?: {
    start?: string;
    end?: string;
  };
  disablePast?: boolean;
  shouldDisableDate?: (day: Date, position: 'start' | 'end') => boolean;
  onOpen?: () => void;
  onClose?: () => void;
  onChange?: (value: DateRange<Date>, context: PickerChangeHandlerContext<DateRangeValidationError>) => void;
  variant?: 'standard' | 'outlined' | 'filled';
  className?: string;
};

const DateRangeInput = ({
  open,
  value,
  labels,
  errors = {},
  variant = 'outlined',
  disablePast = false,
  shouldDisableDate,
  onOpen,
  onClose,
  onChange,
  className = '',
}: Props) => (
  <DateRangePicker
    open={open}
    value={value}
    localeText={labels}
    format="dd-MM-yyyy"
    disablePast={disablePast}
    shouldDisableDate={shouldDisableDate}
    onOpen={onOpen}
    onClose={onClose}
    onChange={onChange}
    className={className}
    slots={{
      textField: TextFieldInput,
      fieldSeparator: () => undefined,
    }}
    slotProps={{
      textField: (props) => ({
        // name: props.position === 'start' ? startName : endName,
        helperText: props.position === 'start' ? errors.start : errors.end,
        variant,
      }),
      popper: {
        className,
      }
    }}
  />
);

export default DateRangeInput;
