import { forwardRef, useCallback } from 'react';
import Button from 'components/general/button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogTitle from '@material-ui/core/DialogTitle';
import Slide from '@material-ui/core/Slide';
import { useRouter } from 'next/router';

const Transition = forwardRef((props, ref) => (
  <Slide direction="up" ref={ref} {...props} />
));

const SignUpModal = ({ visible, handleClose }) => {
  const handleRegisterClick = useCallback((registerType) => {
    const router = useRouter();
    const routeUrls = {
      user: 'user',
      register: 'skipper-register',
    };

    if (router.pathname !== `/auth/${routeUrls[registerType]}`) {
      router.push(`/auth/${routeUrls[registerType]}`);
    }
    handleClose();
  }, []);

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
        <Button onClick={() => handleRegisterClick('user')} color="primary" variant="contained">
          User
        </Button>
        <Button onClick={() => handleRegisterClick('skipper')} color="primary" variant="contained">
          Skipper
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SignUpModal;
