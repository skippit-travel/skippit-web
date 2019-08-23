import React, { PureComponent } from 'react';
import Input from '@material-ui/core/Input';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import Chip from '@material-ui/core/Chip';

class SelectInput extends PureComponent {
    render() {
        const { className, name, label, options, labelProp = 'label', valueProp = 'value', onChange, showLabel = true, ...other } = this.props;
        return (
            <FormControl>
                {
                    showLabel &&
                    <InputLabel htmlFor={name}>{label}</InputLabel>
                }
                <Select
                    {...other}
                    onChange={onChange}
                    input={<Input id={name} />}
                    inputProps={{id:name, name}}
                    MenuProps={{PaperProps:{style:{maxHeight: 400}}}}
                    renderValue={
                        other.multiple
                            ? (
                                selected => <div>
                                    {
                                        selected.map(value => <Chip key={value} label={options.filter(opt => opt[valueProp] === value)[0][labelProp]}/>)
                                    }
                                </div>
                            )
                            : undefined
                    }
                >
                    {
                        options.map(option => <MenuItem key={option[valueProp]} value={option[valueProp]}>{option[labelProp]}</MenuItem>)
                    }
                </Select>
            </FormControl>
        );
    }
}

export default SelectInput;