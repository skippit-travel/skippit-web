import { ChangeEvent, FocusEvent, ReactNode } from 'react';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormControlLabel from '@mui/material/FormControlLabel';
import styles from 'components/general/inputs/checkbox-input.module.scss';

type Props = {
  name: string;
  label?: ReactNode;
  value?: boolean;
  error?: string;
  disableError?: boolean;
  onBlur?: (event: FocusEvent<HTMLButtonElement>) => void;
  onChange?: (event: ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  className?: string;
};

const CheckboxInput = ({ name, label = '', value = false, error, disableError = false, onBlur, onChange, className = '' }: Props) => (
  <FormControl error={!!error} className={className}>
    <FormControlLabel
      control={<Checkbox name={name} value={value} checked={value ?? false} onBlur={onBlur} onChange={onChange} color="primary" />}
      label={label}
    />
    {!disableError && error && <FormHelperText className={styles.error}>{error}</FormHelperText>}
  </FormControl>
);

export default CheckboxInput;
