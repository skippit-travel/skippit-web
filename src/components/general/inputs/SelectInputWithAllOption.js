import PropTypes from 'prop-types';
import { useMemo, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Chip from '@mui/material/Chip';
import Checkbox from '@mui/material/Checkbox';
import FormHelperText from '@mui/material/FormHelperText';
import styled from 'styled-components';

const SelectSC = styled(Select)`
  background-color: #fff;
`;
const PlaceholderSC = styled.em`
  color: ${({ theme }) => theme.palette.primary.light};
`;
const SelectedSC = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.xxxsmall};
`

const getIsSelected = (values, optionValue, isAllSelected) => {
  if (optionValue === 'all') return isAllSelected;
  return values.includes(optionValue);
}

const SelectInput = ({
  id,
  name,
  label,
  options,
  placeholder,
  labelProp,
  valueProp,
  value,
  error,
  onBlur,
  onChange,
  className,
  variant
}) => {
  const { t } = useI18n();
  const isAllSelected = useMemo(() => options.length === value.length, [value, options]);
  const optionsWithAll = useMemo(() => [{ [valueProp]: 'all', [labelProp]: t('options.all') }, ...options], [labelProp, valueProp, options, t]);

  const onChangeWithAll = useCallback(valuesSelected => {
    const hasAllOption = !!valuesSelected
      .filter(value => value === 'all')
      .length;
    if (hasAllOption && !isAllSelected) {
      onChange(name, options.map(option => option[valueProp]));
    }
    else if (hasAllOption && isAllSelected) {
      onChange(name, []);
    }
    else {
      onChange(name, valuesSelected);
    }
  }, [name, valueProp, options, isAllSelected, onChange]);

  return (
    <FormControl variant={variant} error={!!error} style={{ width: '100%' }} className={className}>
      {
        label && <InputLabel htmlFor={name}>{label}</InputLabel>
      }
      <SelectSC
        label={label}
        value={value}
        onBlur={onBlur}
        onChange={e => onChangeWithAll(e.target.value)}
        inputProps={{ id: id ?? name, name }}
        MenuProps={{
          PaperProps: { style: { maxHeight: 400 } },
        }}
        multiple
        displayEmpty
        renderValue={(
          selected => {
            if (selected.length === 0 && placeholder) {
              return (
                <PlaceholderSC>{placeholder}</PlaceholderSC>
              );
            }
            return (
              <SelectedSC>
                {
                  selected.map(selectValue => (
                    <Chip
                      key={selectValue}
                      label={options.filter(opt => opt[valueProp] === selectValue)?.[0]?.[labelProp]}
                      variant="outlined"
                    />
                  ))
                }
              </SelectedSC>
            );
          }
        )}
      >
        {
          optionsWithAll.map(option => (
            <MenuItem
              key={option[valueProp]}
              value={option[valueProp]}
            >
              <Checkbox checked={getIsSelected(value, option[valueProp], isAllSelected)} />
              {option[labelProp]}
            </MenuItem>
          ))
        }
      </SelectSC>
      { error && <FormHelperText id="component-error-text">{error}</FormHelperText> }
    </FormControl>
  );
}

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
  className: PropTypes.string,
  variant: PropTypes.string,
};

SelectInput.defaultProps = {
  id: undefined,
  label: undefined,
  placeholder: undefined,
  labelProp: 'label',
  valueProp: 'value',
  error: '',
  onBlur: () => {},
  className: '',
  variant: 'outlined',
};

export default SelectInput;
