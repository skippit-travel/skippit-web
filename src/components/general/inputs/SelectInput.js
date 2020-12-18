import React from 'react';
import PropTypes from 'prop-types';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import Chip from '@material-ui/core/Chip';
import Checkbox from '@material-ui/core/Checkbox';
import FormHelperText from '@material-ui/core/FormHelperText';

const SelectInput = ({ name, label, options, labelProp, valueProp, value, error, onBlur, onChange, showLabel, multiple, className }) => (
  <FormControl variant="outlined" error={!!error} style={{ width: '100%' }} className={className}>
    {
      showLabel && <InputLabel htmlFor={name}>{label}</InputLabel>
    }
    <Select
      label={label}
      value={value}
      onBlur={onBlur}
      onChange={onChange}
      multiple={multiple}
      inputProps={{ id: name, name }}
      MenuProps={{
        getContentAnchorEl: () => null, // fixes a bug where multiple select moves on select
        PaperProps: { style: { maxHeight: 400 } },
      }}
      renderValue={
        !multiple
          ? undefined
          : (
            selected => (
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
            )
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
    </Select>
    { error && <FormHelperText id="component-error-text">{error}</FormHelperText> }
  </FormControl>
);

SelectInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  options: PropTypes.array.isRequired,
  labelProp: PropTypes.string,
  valueProp: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.array, PropTypes.object]).isRequired,
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func.isRequired,
  showLabel: PropTypes.bool,
  multiple: PropTypes.bool,
  className: PropTypes.string,
};

SelectInput.defaultProps = {
  labelProp: 'label',
  valueProp: 'value',
  error: '',
  onBlur: () => {},
  showLabel: true,
  multiple: false,
  className: '',
};

export default SelectInput;
