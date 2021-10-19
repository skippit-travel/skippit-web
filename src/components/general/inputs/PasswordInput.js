import PropTypes from 'prop-types';
import TextField from '@mui/material/TextField';
import styled from "styled-components";

const TextFieldSC = styled(TextField)`
  .Mui-error {
    margin-left: 0;
  }
`;

const PasswordInput = ({
  name, label, placeholder, value, error, onBlur, onChange, variant, autoComplete, className,
}) => (
  <TextFieldSC
    type="password"
    name={name}
    label={label}
    placeholder={placeholder}
    value={value}
    error={!!error}
    helperText={error}
    variant={variant}
    onChange={onChange}
    onBlur={onBlur}
    autoComplete={autoComplete}
    className={className}
  />
);

PasswordInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string.isRequired,
  error: PropTypes.string,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  variant: PropTypes.string,
  autoComplete: PropTypes.string,
  className: PropTypes.string,
};

PasswordInput.defaultProps = {
  label: '',
  placeholder: '',
  error: undefined,
  onBlur: () => {},
  onChange: () => {},
  variant: undefined,
  autoComplete: null,
  className: '',
};

export default PasswordInput;
