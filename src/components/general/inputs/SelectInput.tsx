import Chip from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Select, { SelectProps } from '@mui/material/Select';
import { SelectChangeEvent as MuiSelectChangeEvent } from '@mui/material';
import styles from 'components/general/inputs/SelectInput.module.css';

type Props = Omit<SelectProps<string | number | any[]>, 'error'> & {
  placeholder?: string;
  options: any[];
  labelProp?: string;
  valueProp?: string;
  error?: string;
  displayEmpty?: boolean;
  multiple?: boolean;
};

const SelectInput = ({
  ref,
  id,
  name,
  label,
  options,
  placeholder,
  labelProp = 'label',
  valueProp = 'value',
  value,
  error = '',
  onBlur = () => {},
  onChange,
  displayEmpty = false,
  multiple = false,
  variant = 'outlined',
  style,
  className = '',
}: Props) => (
  <FormControl variant={variant} error={!!error} className={className} style={style} fullWidth>
    {label && <InputLabel htmlFor={name}>{label}</InputLabel>}
    <Select
      label={label}
      value={value}
      onBlur={onBlur}
      onChange={onChange}
      multiple={multiple}
      inputRef={ref}
      inputProps={{ id: id ?? name, name }}
      MenuProps={{
        PaperProps: { style: { maxHeight: 400 } },
      }}
      displayEmpty={displayEmpty}
      className={styles.select}
      variant={variant}
      renderValue={
        !multiple
          ? undefined
          : selected => {
              if ((selected as any[]).length === 0 && placeholder) {
                return <em className={styles.placeholder}>{placeholder}</em>;
              }
              return (
                <div className={styles.selected}>
                  {(selected as any[]).map((selectValue: any) => (
                    <Chip
                      key={selectValue}
                      label={options.filter(opt => opt[valueProp] === selectValue)?.[0]?.[labelProp]}
                      variant="outlined"
                    />
                  ))}
                </div>
              );
            }
      }
    >
      {options.map(option => (
        <MenuItem key={option[valueProp]} value={option[valueProp]}>
          {multiple && <Checkbox checked={(value as any[]).includes(option[valueProp])} />}
          {option[labelProp]}
        </MenuItem>
      ))}
    </Select>
    {error && <FormHelperText className={styles.error}>{error}</FormHelperText>}
  </FormControl>
);

export default SelectInput;

export type SelectChangeEvent = MuiSelectChangeEvent<string | number | any[]>;
