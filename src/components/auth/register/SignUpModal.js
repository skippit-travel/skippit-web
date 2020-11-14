import { useCallback } from 'react';
import Button from 'components/general/button';
import DialogActions from '@material-ui/core/DialogActions';
import DialogTitle from '@material-ui/core/DialogTitle';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import authUtils from 'utils/auth';
import Modal from 'components/layout/modal/Modal';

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
      <DialogTitle id="alert-dialog-slide-title">What kind of account do you want to create?</DialogTitle>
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
