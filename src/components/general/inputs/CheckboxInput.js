import PropTypes from 'prop-types';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormControlLabel from '@mui/material/FormControlLabel';
import styles from 'components/general/inputs/CheckboxInput.module.css';

// prettier-ignore
const CheckboxInput = ({
  name,
  label = '',
  value = false,
  error,
  disableError = false,
  onBlur = () => {},
  onChange = () => {},
  className = ''
}) => (
  <FormControl error={!!error} className={className}>
    <FormControlLabel
      error={error}
      control={(
        <Checkbox
          // id={name}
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
    {!disableError && error && <FormHelperText className={styles.error}>{error}</FormHelperText>}
  </FormControl>
);

CheckboxInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  value: PropTypes.bool,
  error: PropTypes.string,
  disableError: PropTypes.bool,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  className: PropTypes.string,
};

export default CheckboxInput;
