import React from 'react';
import PropTypes from 'prop-types';
import Input from '@material-ui/core/Input';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import Chip from '@material-ui/core/Chip';

const SelectInput = ({ name, label, options, labelProp, valueProp, onChange, showLabel, className, ...other }) => (
  <FormControl>
    {
      showLabel && <InputLabel htmlFor={name}>{label}</InputLabel>
    }
    <Select
      {...other}
      onChange={onChange}
      input={<Input id={name} />}
      inputProps={{ id: name, name }}
      MenuProps={{ PaperProps: { style: { maxHeight: 400 } } }}
      renderValue={
        other.multiple
          ? (
            selected => (
              <div>
                {
                  selected.map(value => (
                    <Chip
                      key={value}
                      label={options.filter(opt => opt[valueProp] === value)[0][labelProp]}
                    />
                  ))
                }
              </div>
            )
          )
          : undefined
      }
    >
      {
        options.map(option => (
          <MenuItem
            key={option[valueProp]}
            value={option[valueProp]}
          >
            {option[labelProp]}
          </MenuItem>
        ))
      }
    </Select>
  </FormControl>
);

SelectInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  options: PropTypes.array.isRequired,
  labelProp: PropTypes.string,
  valueProp: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  showLabel: PropTypes.bool,
  className: PropTypes.string,
};
SelectInput.defaultProps = {
  labelProp: 'label',
  valueProp: 'value',
  showLabel: true,
  className: '',
};

export default SelectInput;
