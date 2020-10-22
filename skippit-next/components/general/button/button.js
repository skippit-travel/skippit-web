import PropTypes from 'prop-types';
import React from 'react';
import MuiButton from '@material-ui/core/Button';

const Button = ({ type = "button", className, style = {}, onClick, children }) => (
	<MuiButton
		variant="outlined"
		type={type}
		className={`button ${className || ''}`}
		style={style}
		onClick={onClick}
	>
		{children}
	</MuiButton>
);

Button.propTypes = {
	type: PropTypes.string,
	className: PropTypes.string,
	onClick: PropTypes.func
};

export default Button;