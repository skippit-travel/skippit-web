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
		const { label, options, labelProp = 'label', valueProp = 'value', multiple, field, form: { touched, errors }, ...props } = this.props;
		const hasErrors = touched[field.name] && !!errors[field.name];
		return (
			<FormControl error={hasErrors}>
				<InputLabel htmlFor={field.name}>{label}</InputLabel>
				<Select
					{...field} {...props}
					multiple={multiple}
					input={<Input id={field.name} />}
					inputProps={{id:field.name, name: field.name}}
					MenuProps={{PaperProps:{style:{maxHeight: 400}}}}
					renderValue={
						multiple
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
				{ hasErrors && <FormHelperText id="component-error-text">{errors[field.name]}</FormHelperText> }
			</FormControl>
		);
	}
}

export default SelectField;