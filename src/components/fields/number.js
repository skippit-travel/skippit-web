import React, { PureComponent } from 'react';
// import Input from '@material-ui/core/Input';
// import InputLabel from '@material-ui/core/InputLabel';
import TextField from '@material-ui/core/TextField';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import InputAdornment from '@material-ui/core/InputAdornment';

class NumberField extends PureComponent {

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
				<TextField
					{...field}
					{...props}
					id={field.name}
					label={label}
					type="number"
					error={hasErrors}
					InputProps={{
						startAdornment: <InputAdornment position="start">&euro;</InputAdornment>,
					}}
				/>
				{ hasErrors && <FormHelperText id="component-error-text">{errors[field.name]}</FormHelperText> }

				{/*<InputLabel htmlFor={field.name}>{label}</InputLabel>*/}
				{/*<Input*/}
					{/*{...field} {...props} id={field.name}*/}
					{/*startAdornment={<InputAdornment position="start">&euro;</InputAdornment>}*/}
				{/*/>*/}
				{/*{ hasErrors && <FormHelperText id="component-error-text">{errors[field.name]}</FormHelperText> }*/}
			</FormControl>
		);
	}
}

export default NumberField;