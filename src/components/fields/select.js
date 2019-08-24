import React, { PureComponent } from 'react';
import Input from '@material-ui/core/Input';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import Chip from '@material-ui/core/Chip';
import FormHelperText from "@material-ui/core/FormHelperText/FormHelperText";

class SelectField extends PureComponent {
	render() {
		const { className, label, options, labelProp = 'label', valueProp = 'value', field, form: { touched, errors }, ...other } = this.props;
		const { name } = field;
		const hasErrors = touched[name] && !!errors[name];
		return (
			<FormControl error={hasErrors}>
				<InputLabel htmlFor={name}>{label}</InputLabel>
				<Select
					{...field}
					{...other}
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
					} >
					{
						options.map(option => <MenuItem key={option[valueProp]} value={option[valueProp]}>{option[labelProp]}</MenuItem>)
					}
				</Select>
				{ hasErrors && <FormHelperText id="component-error-text" className="Mui-error">{errors[name]}</FormHelperText> }
			</FormControl>
		);
	}
}

export default SelectField;