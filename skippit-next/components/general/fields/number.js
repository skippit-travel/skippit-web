import React, { PureComponent } from 'react';
import TextField from '@material-ui/core/TextField';
import InputAdornment from '@material-ui/core/InputAdornment';

class NumberField extends PureComponent {

	render() {
		const {
			label,
			field, // { name, value, onChange, onBlur }
			form: { touched, errors }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
			type = "number",
			...props
		} = this.props;
		const hasErrors = touched[field.name] && errors[field.name];

		let inputProps = {};
		if ( type === 'currency' ) {
			inputProps = {
				startAdornment: <InputAdornment position="start">&euro;</InputAdornment>,
			}
		}

		return (
			<TextField
				{...field}
				{...props}
				id={field.name}
				label={label}
				type="number"
				error={hasErrors}
				helperText={hasErrors}
				InputProps={inputProps}
			/>
		);
	}
}

export default NumberField;