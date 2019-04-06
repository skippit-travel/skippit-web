import React, { PureComponent } from 'react';
import { DatePicker } from 'material-ui-pickers';

class DatePickerField extends PureComponent {

	render() {
		const {
			field, // { name, value, onChange, onBlur }
			form: { touched, errors, setFieldValue, setFieldError, setFieldTouched }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
			...other
		} = this.props;
		const { name, value } = field;
		const error = touched[name] && errors[name];
		return (
			<DatePicker
				{...field}
				{...other}
				value={value}
				placeholder="dd/MM/yyyy"
				error={!!error}
				helperText={error}
				format="dd/MM/yyyy"
				onError={(_, error) => {
					setFieldError(name, error);
					setFieldTouched(name, true, false);
				}}
				onChange={date => {
					setFieldValue(name, date, true);
					setFieldTouched(name, true, false);
				}}
				mask={value => (value ? [/\d/, /\d/, '/', /\d/, /\d/, '/', /\d/, /\d/, /\d/, /\d/] : [])}/>
		);
	}
}

export default DatePickerField;