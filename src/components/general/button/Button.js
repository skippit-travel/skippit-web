import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import MuiButton from '@mui/material/Button';
import styled from 'styled-components';

// eslint-disable-next-line react/display-name
const Button = forwardRef(({
  type = 'button', className, onClick, children, variant, style, color, ...props
}, ref) => (
  <MuiButton
    variant={variant}
    type={type}
    className={`button ${className}`}
    style={style}
    onClick={onClick}
    color={color}
    ref={ref}
    {...props}
  >
    {children}
  </MuiButton>
));

const StyledButton = styled(Button)`
  && {
    background-color: ${(props) => props.color === 'primary' && props.theme.palette.primary.main};
    width: ${(props) => props.fullWidth && '100%'};
  }
`;

Button.propTypes = {
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  className: PropTypes.string,
  style: PropTypes.object,
  variant: PropTypes.oneOf(['contained', 'outlined', 'text']),
  onClick: PropTypes.func,
  color: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.element, PropTypes.string]),
};
Button.defaultProps = {
  type: 'button',
  className: '',
  style: {},
  onClick: () => {},
  children: '',
  variant: 'text',
  color: 'inherit',
};

export default StyledButton;
