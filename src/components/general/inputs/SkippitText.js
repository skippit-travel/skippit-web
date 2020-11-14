import PropTypes from 'prop-types';
import Input from '@material-ui/core/OutlinedInput';
import { withStyles } from '@material-ui/core/styles';
import InputLabel from '@material-ui/core/InputLabel';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';

const styles = {
  'input-container': {
    width: '100%',
    height: 85,
  },
};

const SkippitText = ({
  type, name, label, placeholder, value, error, onBlur, onChange, classes, variant, autoComplete,
}) => (
  <FormControl error={!!error} className={classes['input-container']}>
    <InputLabel htmlFor={name} variant={variant}>
      {label}
    </InputLabel>
    <Input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onBlur={onBlur}
      onChange={onChange}
      variant={variant}
      label={label}
      autoComplete={autoComplete}
    />
    { error && <FormHelperText id="component-error-text">{error}</FormHelperText> }
  </FormControl>
);

SkippitText.propTypes = {
  type: PropTypes.string,
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string,
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  classes: PropTypes.object,
  variant: PropTypes.string,
  autoComplete: PropTypes.string,
};

SkippitText.defaultProps = {
  type: 'text',
  label: '',
  placeholder: '',
  value: '',
  error: undefined,
  onBlur: () => {},
  onChange: () => {},
  classes: {},
  variant: undefined,
  autoComplete: null,
};

export default withStyles(styles)(SkippitText);
