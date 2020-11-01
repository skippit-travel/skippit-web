import PropTypes from 'prop-types';
import React from 'react';
import MuiButton from '@material-ui/core/Button';

const Button = ({
  type = 'button', className, onClick, children, variant, style, color,
}) => (
  <MuiButton
    variant={variant}
    type={type}
    className={`button ${className || ''}`}
    style={style}
    onClick={onClick}
    color={color}
  >
    {children}
  </MuiButton>
);

Button.propTypes = {
  type: PropTypes.string,
  className: PropTypes.string,
  style: PropTypes.object,
  variant: PropTypes.string,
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
  variant: 'outlined',
  color: 'inherit',
};

export default Button;
