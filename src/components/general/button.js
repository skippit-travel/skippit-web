import React from 'react';
import PropTypes from 'prop-types';

const Button = ({type, className, onClick, children}) => (
	<button type={type || "button"} className={`button ${className || ''}`} onClick={onClick}>{children}</button>
);

Button.propTypes = {
	type: PropTypes.string,
	className: PropTypes.string,
	onClick: PropTypes.func
};

export default React.memo(Button);