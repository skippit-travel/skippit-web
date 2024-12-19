import TextField from '@mui/material/TextField';
import useWindowSize from 'hooks/general/useWindowSize';
import BorderSpacer from 'components/general/BorderSpacer';
import { TextFieldProps } from '@mui/material/TextField/TextField';
import { TypographyProps } from '@mui/material/Typography/Typography';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';
import { DateRangePickerProps } from '@mui/x-date-pickers-pro/DateRangePicker/DateRangePicker.types';
import styles from 'components/general/inputs/HomeDateRangeInput.module.scss';

type TextFieldPropsCustom = TextFieldProps & {
  ownerState: {
    position: 'start' | 'end';
    value: [Date | null, Date | null];
  };
};

type SeparatorProps = TypographyProps & {
  hideOnMobile?: boolean;
};

type Props = DateRangePickerProps<string | Date> & {
  startName: string;
  endName: string;
  startLabel?: string;
  endLabel?: string;
  errors?: any;
  variant?: 'outlined' | 'standard' | 'filled';
};

const Separator = (props: SeparatorProps) => {
  const { isMobile } = useWindowSize();
  if (isMobile) return null;
  return <BorderSpacer {...props} className={styles.separator} />;
};

const TextFieldInput = (props: TextFieldPropsCustom) => {
  let value: unknown = '';
  if (
    // Check if there is a value for start or end. if yes set the value else leave it undefined
    (props.ownerState.position === 'start' && props.ownerState.value[0] !== null) ||
    (props.ownerState.position === 'end' && props.ownerState.value[1] !== null)
  ) {
    value = props.value;
  }
  return <TextField {...props} value={value} className={styles.textField} />;
};

const HomeDateRangeInput = ({
  open,
  value,
  errors = {},
  variant = 'outlined',
  disablePast = false,
  shouldDisableDate,
  onOpen,
  onClose,
  onChange,
  startName,
  endName,
  startLabel,
  endLabel,
  className = '',
}: Props) => {
  return (
    <DateRangePicker
      open={open}
      value={value}
      format="dd-MM-yyyy"
      localeText={{ start: startLabel, end: endLabel }}
      disablePast={disablePast}
      shouldDisableDate={shouldDisableDate}
      onOpen={onOpen}
      onClose={onClose}
      onChange={onChange}
      slots={{
        textField: TextFieldInput,
        fieldSeparator: Separator,
      }}
      slotProps={{
        textField: props => ({
          name: props.position === 'start' ? startName : endName,
          helperText: props.position === 'start' ? errors.start : errors.end,
          variant,
          InputLabelProps: {
            shrink: false,
          },
        }),
        fieldSeparator: {
          hideOnMobile: true,
        } as SeparatorProps,
      }}
      className={`${styles.dateRangePicker} ${className}`}
    />
  );
};

export default HomeDateRangeInput;
