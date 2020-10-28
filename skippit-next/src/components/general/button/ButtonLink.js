import React from 'react';
import PropTypes from 'prop-types';

const ButtonLink = ({ type, className, onClick, children }) => (
  <button
    type={type}
    className={`button--link ${className}`}
    onClick={onClick}
  >
    {children}
  </button>
);

ButtonLink.propTypes = {
  type: PropTypes.string,
  className: PropTypes.string,
  onClick: PropTypes.func,
  children: PropTypes.element.isRequired,
};

ButtonLink.defaultProps = {
  type: 'button',
  className: '',
  onClick: () => {},
};

export default React.memo(ButtonLink);
