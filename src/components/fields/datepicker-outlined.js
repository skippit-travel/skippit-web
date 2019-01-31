import React, { PureComponent } from 'react';
import { DatePicker } from 'material-ui-pickers';

class DatePickerOutlinedField extends PureComponent {

	render() {
		const {
			field: { name, value }, // { name, value, onChange, onBlur }
			form: { errors, setFieldValue, setFieldError }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
			...other
		} = this.props;

		return (
			<DatePicker
				{...other}
				variant="outlined"
				value={value}
				placeholder="dd/MM/yyyy"
				error={!!errors[name]}
				helperText={errors[name]}
				format="dd/MM/yyyy"
				onError={(_, error) => setFieldError(name, error)}
				onChange={date => setFieldValue(name, date, true)}
				mask={value => (value ? [/\d/, /\d/, '/', /\d/, /\d/, '/', /\d/, /\d/, /\d/, /\d/] : [])}/>
		);
	}
}

export default DatePickerOutlinedField;