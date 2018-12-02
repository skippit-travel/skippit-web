import React, { PureComponent } from 'react';
import Input from '@material-ui/core/Input';
import InputLabel from '@material-ui/core/InputLabel';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';

class InputField extends PureComponent {
	render() {
		const {
			label,
			field, // { name, value, onChange, onBlur }
			form: { touched, errors }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
			...props
		} = this.props;
		const hasErrors = touched[field.name] && !!errors[field.name];
		return (
			<FormControl error={hasErrors}>
				<InputLabel htmlFor={field.name}>{label}</InputLabel>
				<Input id={field.name} {...field} {...props} />
				{ hasErrors && <FormHelperText id="component-error-text">{errors[field.name]}</FormHelperText> }
			</FormControl>
		);
	}
}

export default InputField;