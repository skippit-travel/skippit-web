import React from 'react';
import PropTypes from 'prop-types';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import Chip from '@material-ui/core/Chip';
import Checkbox from '@material-ui/core/Checkbox';
import FormHelperText from '@material-ui/core/FormHelperText';
import styled from 'styled-components';

const SelectSC = styled(Select)`
  background-color: #fff;
`;
const PlaceholderSC = styled.em`
  color: ${({ theme }) => theme.palette.primary.light};
`;

const SelectInput = ({ id, name, label, options, placeholder, labelProp, valueProp, value, error, onBlur,
  onChange, multiple, className, variant }) => (
    <FormControl variant={variant} error={!!error} style={{ width: '100%' }} className={className}>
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
          getContentAnchorEl: () => null, // fixes a bug where multiple select moves on select
          PaperProps: { style: { maxHeight: 400 } },
        }}
        displayEmpty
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
  multiple: PropTypes.bool,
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
  multiple: false,
  className: '',
  variant: 'outlined',
};

export default SelectInput;
