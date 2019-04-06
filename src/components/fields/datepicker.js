import React, { PureComponent } from 'react';
import { DatePicker } from 'material-ui-pickers';

class DatePickerField extends PureComponent {

	render() {
		const {
			field, // { name, value, onChange, onBlur }
			form: { touched, errors, setFieldValue, setFieldError }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
			...other
		} = this.props;
		const { name, value } = field;
		const hasErrors = touched[field.name] && !!errors[field.name];
		return (
			<DatePicker
				{...other}
				value={value}
				placeholder="dd/MM/yyyy"
				error={hasErrors}
				helperText={errors[name]}
				format="dd/MM/yyyy"
				onError={(_, error) => setFieldError(name, error)}
				onChange={date => setFieldValue(name, date, true)}
				mask={value => (value ? [/\d/, /\d/, '/', /\d/, /\d/, '/', /\d/, /\d/, /\d/, /\d/] : [])}/>
		);
	}
}

export default DatePickerField;