import PropTypes from 'prop-types';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import FormHelperText from '@mui/material/FormHelperText';
import styled from 'styled-components';

const FormHelperTextSC = styled(FormHelperText)`
  &.Mui-error {
    margin-left: 0;
  }
`;

const CheckboxInput = ({ name, label, value, error, disableError, onBlur, onChange, className }) => (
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
    {!disableError && error && <FormHelperTextSC>{error}</FormHelperTextSC>}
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

CheckboxInput.defaultProps = {
  label: '',
  value: false,
  error: undefined,
  disableError: false,
  onBlur: () => {},
  onChange: () => {},
  className: '',
};

export default CheckboxInput;
