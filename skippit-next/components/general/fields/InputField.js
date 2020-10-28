import React from 'react';
import Input from '@material-ui/core/Input';
import { withStyles } from '@material-ui/core/styles';
import InputLabel from '@material-ui/core/InputLabel';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';

const styles = {
  'input-container': {
    width: '100%',
    height: 68,
  },
};

const InputField = ({ classes, label, field, form: { touched, errors }, ...other }) => {
  const hasErrors = touched[field.name] && !!errors[field.name];
  return (
    <FormControl error={hasErrors} className={classes['input-container']}>
      <InputLabel htmlFor={field.name}>{label}</InputLabel>
      <Input {...field} {...other} id={field.name} />
      { hasErrors && <FormHelperText id="component-error-text">{errors[field.name]}</FormHelperText> }
    </FormControl>
  );
};

export default withStyles(styles)(InputField);
