import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Chip from '@mui/material/Chip';
import Select from '@mui/material/Select';
import { useMemo, useCallback } from 'react';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import styles from 'components/general/inputs/SelectInputWithAllOption.module.css';

const getIsSelected = (values, optionValue, isAllSelected) => {
  if (optionValue === 'all') return isAllSelected;
  return values.includes(optionValue);
};

const SelectInput = ({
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
  variant = 'outlined',
  className = '',
}) => {
  const { t } = useI18n();
  const isAllSelected = useMemo(() => options.length === value.length, [value, options]);
  const optionsWithAll = useMemo(() => [{ [valueProp]: 'all', [labelProp]: t('options.all') }, ...options], [labelProp, valueProp, options, t]);

  const onChangeWithAll = useCallback(
    valuesSelected => {
      const hasAllOption = !!valuesSelected.filter(value => value === 'all').length;
      if (hasAllOption && !isAllSelected) {
        onChange(
          name,
          options.map(option => option[valueProp])
        );
      } else if (hasAllOption && isAllSelected) {
        onChange(name, []);
      } else {
        onChange(name, valuesSelected);
      }
    },
    [name, valueProp, options, isAllSelected, onChange]
  );

  return (
    <FormControl variant={variant} error={!!error} className={className} fullWidth>
      {label && <InputLabel htmlFor={name}>{label}</InputLabel>}
      <Select
        label={label}
        value={value}
        onBlur={onBlur}
        onChange={e => onChangeWithAll(e.target.value)}
        inputProps={{ id: id ?? name, name }}
        MenuProps={{
          PaperProps: { style: { maxHeight: 400 } },
        }}
        multiple
        className={styles.select}
        displayEmpty={displayEmpty}
        renderValue={selected => {
          if (selected.length === 0 && placeholder) {
            return <em className={styles.placeholder}>{placeholder}</em>;
          }
          return (
            <div className={styles.selected}>
              {selected.map(selectValue => (
                <Chip key={selectValue} label={options.filter(opt => opt[valueProp] === selectValue)?.[0]?.[labelProp]} variant="outlined" />
              ))}
            </div>
          );
        }}
      >
        {optionsWithAll.map(option => (
          <MenuItem key={option[valueProp]} value={option[valueProp]}>
            <Checkbox checked={getIsSelected(value, option[valueProp], isAllSelected)} />
            {option[labelProp]}
          </MenuItem>
        ))}
      </Select>
      {error && (
        <FormHelperText id="component-error-text" className={styles.error}>
          {error}
        </FormHelperText>
      )}
    </FormControl>
  );
};

SelectInput.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  options: PropTypes.array.isRequired,
  labelProp: PropTypes.string,
  valueProp: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.array, PropTypes.object]).isRequired,
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func.isRequired,
  displayEmpty: PropTypes.bool,
  className: PropTypes.string,
  variant: PropTypes.string,
};

export default SelectInput;
