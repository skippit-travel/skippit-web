import PropTypes from 'prop-types';
import React from 'react';
import MuiButton from '@material-ui/core/Button';

const Button = React.forwardRef(({
  type = 'button', className, onClick, children, variant, style, color, ...props
}, ref) => (
  <MuiButton
    variant={variant}
    type={type}
    className={`button ${className || ''}`}
    style={style}
    onClick={onClick}
    color={color}
    ref={ref}
    {...props}
  >
    {children}
  </MuiButton>
));

Button.propTypes = {
  type: PropTypes.string,
  className: PropTypes.string,
  style: PropTypes.object,
  variant: PropTypes.oneOfType([PropTypes.undefined, PropTypes.string]),
  onClick: PropTypes.func,
  color: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.element, PropTypes.string]),
};
Button.defaultProps = {
  type: 'button',
  className: undefined,
  style: {},
  onClick: () => {},
  children: '',
  variant: undefined,
  color: 'inherit',
};

export default Button;
