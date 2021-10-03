import { useCallback } from 'react';
import PropTypes from 'prop-types';
import { useRouter } from 'next/router';
import authUtils from 'utils/auth';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import Button from 'components/general/button';
import Modal from 'components/layout/modal/Modal';
import styled from 'styled-components';

const DialogTitleSC = styled(DialogTitle)`
  && {
    font-weight: 400;
  }
`;

const SignUpModal = ({ visible, handleClose }) => {
  const router = useRouter();

  const handleRegisterClick = useCallback((registerType) => {
    if (router.pathname !== authUtils.urls.register[registerType]) {
      router.push(authUtils.urls.register[registerType]);
    }
    handleClose();
  }, [router, handleClose]);

  return (
    <Modal visible={visible} handleClose={handleClose}>
      <DialogTitleSC id="alert-dialog-slide-title">What kind of account do you want to create?</DialogTitleSC>
      <DialogActions>
        <Button onClick={() => handleRegisterClick('user')} color="primary" variant="contained">
          User
        </Button>
        <Button onClick={() => handleRegisterClick('skipper')} color="primary" variant="contained">
          Skipper
        </Button>
      </DialogActions>
    </Modal>
  );
};

SignUpModal.propTypes = {
  handleClose: PropTypes.func.isRequired,
  visible: PropTypes.bool.isRequired,
};

export default SignUpModal;
