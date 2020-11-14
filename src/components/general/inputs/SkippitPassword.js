import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import FormControl from '@material-ui/core/FormControl';
import TextField from '@material-ui/core/TextField';
import FormHelperText from '@material-ui/core/FormHelperText';

const styles = {
  'input-container': {
    width: '100%',
    height: 85,
  },
};

const SkippitPassword = ({
  name, label, placeholder, value, error, className, onBlur, onChange, classes, variant, autoComplete,
}) => (
  <div className={`ely-password ${className ?? ''}`}>
    <FormControl error={!!error} className={classes['input-container']}>
      <TextField
        type="password"
        name={name}
        label={label}
        placeholder={placeholder}
        value={value}
        error={!!error}
        variant={variant}
        onChange={onChange}
        onBlur={onBlur}
        autoComplete={autoComplete}
      />
      {error && <FormHelperText className="u-color-problem">{error}</FormHelperText>}
    </FormControl>
  </div>
);

SkippitPassword.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string.isRequired,
  error: PropTypes.string,
  className: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  classes: PropTypes.object,
  variant: PropTypes.string,
  autoComplete: PropTypes.string,
};

SkippitPassword.defaultProps = {
  label: '',
  placeholder: '',
  error: undefined,
  className: '',
  onBlur: () => {},
  onChange: () => {},
  classes: {},
  variant: undefined,
  autoComplete: null,
};

export default withStyles(styles)(SkippitPassword);
