import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import Fade from '@mui/material/Fade';
// import Slide from '@mui/material/Slide';
import Dialog from '@mui/material/Dialog';

// eslint-disable-next-line react/display-name
const Transition = forwardRef(({ children, ...rest }, ref) => (
  <Fade
    // direction="up"
    ref={ref}
    {...rest}
  >
    {children}
  </Fade>
));
Transition.propTypes = {
  children: PropTypes.node.isRequired
};

const Modal = ({ visible, handleClose, children }) => (
  visible && (
    <Dialog
      open={visible}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
      aria-labelledby="alert-dialog-slide-title"
      aria-describedby="alert-dialog-slide-description"
    >
      { children }
    </Dialog>
  )
);

Modal.propTypes = {
  visible: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

export default Modal;
