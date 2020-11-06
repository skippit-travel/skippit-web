import PropTypes from 'prop-types';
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

const SkippitText = ({
  type, name, label, placeholder, value, error, onBlur, onChange, classes,
}) => (
  <FormControl error={!!error} className={classes['input-container']}>
    <InputLabel htmlFor={name}>
      {label}
    </InputLabel>
    <Input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onBlur={onBlur}
      onChange={onChange}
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
};

export default withStyles(styles)(SkippitText);
