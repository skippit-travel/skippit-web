import React from 'react';
import PropTypes from 'prop-types';
import Chip from '@mui/material/Chip';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import styled from 'styled-components';

const SelectSC = styled(Select)`
    background-color: #fff;
`;
const PlaceholderSC = styled.em`
    color: ${({ theme }) => theme.palette.primary.light};
`;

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
  multiple = false,
  variant = 'outlined',
  style,
  className = '',
}) => (
  <FormControl
    variant={variant}
    error={!!error}
    className={className}
    style={style}
    fullWidth
  >
    {
      label && <InputLabel htmlFor={name}>{label}</InputLabel>
    }
    <SelectSC
      label={label}
      value={value}
      onBlur={onBlur}
      onChange={onChange}
      multiple={multiple}
      inputProps={{ id: id ?? name, name }}
      MenuProps={{
        PaperProps: { style: { maxHeight: 400 } },
      }}
      displayEmpty={displayEmpty}
      renderValue={
        !multiple
          ? undefined
          : (
            selected => {
              if (selected.length === 0 && placeholder) {
                return (
                  <PlaceholderSC>{placeholder}</PlaceholderSC>
                );
              }
              return (
                <div>
                  {
                    selected.map(selectValue => (
                      <Chip
                        key={selectValue}
                        label={options.filter(opt => opt[valueProp] === selectValue)?.[0]?.[labelProp]}
                        variant="outlined"
                      />
                    ))
                  }
                </div>
              );
            }
          )
      }
    >
      {
        options.map(option => (
          <MenuItem
            key={option[valueProp]}
            value={option[valueProp]}
          >
            { multiple && <Checkbox checked={value.includes(option[valueProp])} /> }
            {option[labelProp]}
          </MenuItem>
        ))
      }
    </SelectSC>
    { error && <FormHelperText id="component-error-text">{error}</FormHelperText> }
  </FormControl>
);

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
  multiple: PropTypes.bool,
  className: PropTypes.string,
  variant: PropTypes.string,
  style: PropTypes.object,
};

export default SelectInput;
