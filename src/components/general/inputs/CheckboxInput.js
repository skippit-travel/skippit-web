import PropTypes from 'prop-types';
import FormControl from '@material-ui/core/FormControl';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import FormHelperText from '@material-ui/core/FormHelperText';

const CheckboxInput = ({ name, label, value, error, onBlur, onChange, className }) => (
  <FormControl error={!!error} className={className}>
    <FormControlLabel
      error={error}
      control={(
        <Checkbox
          id={name}
          name={name}
          value={value}
          checked={value ?? false}
          onBlur={onBlur}
          onChange={onChange}
          color="primary"
        />
      )}
      label={label}
    />
    {error && <FormHelperText id="component-error-text">{error}</FormHelperText>}
  </FormControl>
);

CheckboxInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  value: PropTypes.bool,
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  className: PropTypes.string,
};

CheckboxInput.defaultProps = {
  label: undefined,
  value: false,
  error: undefined,
  onBlur: () => {},
  onChange: () => {},
  className: '',
};

export default CheckboxInput;
