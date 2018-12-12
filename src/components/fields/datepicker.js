import React, { PureComponent } from 'react';
import format from 'date-fns/format';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import { DatePicker } from 'material-ui-pickers';


class DatePickerField extends PureComponent {
	render() {
		const {
			label,
			field, // { name, value, onChange, onBlur }
			form: { touched, errors }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
			...props
		} = this.props;
		const hasErrors = touched[field.name] && !!errors[field.name];

		const handleChange = (value) => {
			this.props.form.setFieldValue(field.name, value);
		}

		const handleBlur = () =>
			this.props.form.setFieldTouched(field.name, true);

		return (
			<FormControl error={hasErrors}>
				<DatePicker
					{...field} {...props}
					id={field.name}
					label={label}
					placeholder="DD/MM/YYY"
					value={field.value || null}
					format={format(field.value || null, 'dd/MM/YYYY', { awareOfUnicodeTokens: true })}
					keyboard={true}
					// mask={value => (value ? [/\d/, /\d/, '/', /\M/, /\M/, '/', /\Y/, /\Y/, /\Y/, /\Y/] : [])}
					onChange={handleChange}
					onBlur={handleBlur}/>
				{ hasErrors && <FormHelperText id="component-error-text">{errors[field.name]}</FormHelperText> }
			</FormControl>
		);
	}
}

export default DatePickerField;