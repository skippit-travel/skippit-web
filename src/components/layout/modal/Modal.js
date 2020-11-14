import React from 'react';
import PropTypes from 'prop-types';

const Modal = ({ visible, handleClose, children }) => (
  React.cloneElement(children, { visible, handleClose })
);

Modal.propTypes = {
  visible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default Modal;
