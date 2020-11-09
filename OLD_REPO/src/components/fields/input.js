import React, { PureComponent } from 'react';
import Input from '@material-ui/core/Input';
import { withStyles } from '@material-ui/core/styles';
import InputLabel from '@material-ui/core/InputLabel';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';

const styles = {
	"input-container": {
		height:68
	}
};

class InputField extends PureComponent {
	render() {
		const {
			classes,
			label,
			field, // { name, value, onChange, onBlur }
			form: { touched, errors }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
			...props
		} = this.props;
		const hasErrors = touched[field.name] && !!errors[field.name];
		return (
			<FormControl error={hasErrors} className={classes["input-container"]}>
				<InputLabel htmlFor={field.name}>{label}</InputLabel>
				<Input {...field} {...props} id={field.name} />
				{ hasErrors && <FormHelperText id="component-error-text">{errors[field.name]}</FormHelperText> }
			</FormControl>
		);
	}
}

export default withStyles(styles)(InputField);