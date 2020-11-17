import PropTypes from 'prop-types';
import TextField from '@material-ui/core/TextField';
import InputAdornment from '@material-ui/core/InputAdornment';

const NumberField = ({ name, label, type, value, error, onBlur, onChange }) => {
  let inputProps = {};
  if (type === 'currency') {
    inputProps = {
      startAdornment: <InputAdornment position="start">&euro;</InputAdornment>,
    };
  }
  return (
    <TextField
      id={name}
      name={name}
      label={label}
      value={value}
      type="number"
      error={!!error}
      helperText={error}
      InputProps={inputProps}
      onBlur={onBlur}
      onChange={onChange}
    />
  );
};

NumberField.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  type: PropTypes.string,
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
};

NumberField.defaultProps = {
  label: undefined,
  type: 'number',
  error: undefined,
  onBlur: () => {},
  onChange: () => {},
};

export default NumberField;
