import Chip from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Select, { SelectProps } from '@mui/material/Select';
import { SelectChangeEvent as MuiSelectChangeEvent } from '@mui/material';
import useI18n from 'i18n/use-i18n';
import styles from 'components/general/inputs/select-input.module.scss';

type OptionValue = string | number;
type SelectValue = OptionValue | OptionValue[];
export type SelectOption = { value: OptionValue; label: string };

type Props = Omit<SelectProps<SelectValue>, 'error'> & {
  placeholder?: string;
  options: SelectOption[];
  error?: string;
  displayEmpty?: boolean;
  multiple?: boolean;
  allOption?: boolean;
};

const ALL = 'all';

const SelectInput = ({
  allOption = false,
  ref,
  id,
  name,
  label,
  options,
  placeholder,
  value,
  error = '',
  onBlur = () => {},
  onChange,
  displayEmpty = false,
  multiple = false,
  variant = 'outlined',
  style,
  className = '',
}: Props) => {
  const { t } = useI18n();
  const allValues = options.map(option => option.value);
  const isAllSelected = Array.isArray(value) && value.length === options.length;
  const shownOptions = allOption ? [{ value: ALL, label: t('options.all') }, ...options] : options;
  const isChecked = (optionValue: OptionValue) => (optionValue === ALL ? isAllSelected : Array.isArray(value) && value.includes(optionValue));

  const handleChange: SelectProps<SelectValue>['onChange'] = (event, child) => {
    const selected = event.target.value;
    if (allOption && Array.isArray(selected) && selected.includes(ALL)) {
      event.target.value = isAllSelected ? [] : allValues;
    }
    onChange?.(event, child);
  };

  return (
    <FormControl variant={variant} error={!!error} className={className} style={style} fullWidth>
      {label && <InputLabel htmlFor={name}>{label}</InputLabel>}
      <Select
        label={label}
        value={value}
        onBlur={onBlur}
        onChange={handleChange}
        multiple={multiple || allOption}
        inputRef={ref}
        inputProps={{ id: id ?? name, name }}
        MenuProps={{
          PaperProps: { style: { maxHeight: 400 } },
        }}
        displayEmpty={displayEmpty}
        className={styles.select}
        variant={variant}
        renderValue={
          !multiple && !allOption
            ? undefined
            : selected => {
                const selectedValues = Array.isArray(selected) ? selected : [selected];
                if (selectedValues.length === 0 && placeholder) {
                  return <em className={styles.placeholder}>{placeholder}</em>;
                }
                return (
                  <div className={styles.selected}>
                    {selectedValues.map(selectValue => (
                      <Chip
                        key={selectValue}
                        label={options.find(opt => opt.value === selectValue)?.label}
                        variant="outlined"
                      />
                    ))}
                  </div>
                );
              }
        }
      >
        {shownOptions.map(option => (
          <MenuItem key={option.value} value={option.value}>
            {(multiple || allOption) && <Checkbox checked={isChecked(option.value)} />}
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {error && <FormHelperText className={styles.error}>{error}</FormHelperText>}
    </FormControl>
  );
};

export default SelectInput;

export type SelectChangeEvent = MuiSelectChangeEvent<SelectValue>;
