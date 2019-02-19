import PropTypes from 'prop-types';
import React from 'react';

const ButtonLink = ({type = "button", className, onClick, children}) => (
	<button type={type} className={`button--link ${className || ''}`} onClick={onClick}>{children}</button>
);

ButtonLink.propTypes = {
	type: PropTypes.string,
	className: PropTypes.string,
	onClick: PropTypes.func
};

export default React.memo(ButtonLink);