import React, { Component } from 'react';
import { DatePicker } from '@material-ui/pickers';

// TODO: fix helperText
class DatePickerOutlinedField extends Component {

	render() {
		const {
			field, // { name, value, onChange, onBlur }
			form: { touched, errors, setFieldValue, setFieldError }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
			...other
		} = this.props;
		const { name, value } = field;
		const error = touched[name] && errors[name];
		return (
			<DatePicker
				{...field}
				{...other}
				inputVariant="outlined"
				value={value}
				placeholder="dd/MM/yyyy"
				error={!!error}
				// helperText={error}
				format="dd/MM/yyyy"
				onError={(_, error) => setFieldError(name, error)}
				onChange={date => setFieldValue(name, date, true)}
			/>
		);
	}
}

export default DatePickerOutlinedField;