import React from 'react';
import PropTypes from 'prop-types';
import { useRouter } from 'next/router';

const Modal = ({ visible, handleClose, children }) => {
  const router = useRouter();

  const handleRegisterClick = () => {
    router.push('/auth/register');
  };

  return (
    React.cloneElement(children, { visible, handleClose, handleRegisterClick })
  );
};

Modal.propTypes = {
  visible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default Modal;
