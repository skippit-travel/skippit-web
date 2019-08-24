import React, { PureComponent } from 'react';
import FormControl from '@material-ui/core/FormControl';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import FormHelperText from '@material-ui/core/FormHelperText';

class CheckboxField extends PureComponent {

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
            <FormControl error={hasErrors}>
                <FormControlLabel
                    error={errors[field.name]}
                    control={
                        <Checkbox
                            {...field}
                            checked={field.value || false}
                            color="primary"
                        />
                    }
                    label={label}
                />
                { hasErrors && <FormHelperText id="component-error-text">{errors[field.name]}</FormHelperText> }
            </FormControl>
        );
    }
}

export default CheckboxField;