import { forwardRef } from 'react';
import PropTypes from 'prop-types';
import Button from 'components/general/button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogTitle from '@material-ui/core/DialogTitle';
import Slide from '@material-ui/core/Slide';
import { useRouter } from 'next/router';

const Transition = forwardRef((props, ref) => (
  <Slide direction="up" ref={ref} {...props} />
));

const Modal = ({ visible, handleClose }) => {
  const router = useRouter();

  const handleRegisterClick = () => {
    router.push('/auth/register');
  };

  return (
    <Dialog
      open={visible}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
      aria-labelledby="alert-dialog-slide-title"
      aria-describedby="alert-dialog-slide-description"
    >
      <DialogTitle id="alert-dialog-slide-title">What kind of account do you want to create?</DialogTitle>
      <DialogActions>
        <Button onClick={handleRegisterClick} color="primary" variant="contained">
          User
        </Button>
        <Button onClick={handleRegisterClick} color="primary" variant="contained">
          Skipper
        </Button>
      </DialogActions>
    </Dialog>
  );
};

Modal.propTypes = {
  visible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default Modal;
