import { ReactElement } from 'react';
import Fade from '@mui/material/Fade';
import Dialog, { DialogProps } from '@mui/material/Dialog';
import { TransitionProps } from '@mui/material/transitions';

type CustomTransitionProps = TransitionProps & {
  ref?: ((node: any) => void) | null;
  children: ReactElement;
};

const Transition = ({ ref, children, ...rest }: CustomTransitionProps) => (
  <Fade
    // direction="up"
    ref={ref}
    {...rest}
  >
    {children}
  </Fade>
);

const Modal = ({ open, onClose, children }: DialogProps) =>
  open && (
    <Dialog
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={onClose}
      aria-labelledby="alert-dialog-slide-title"
      aria-describedby="alert-dialog-slide-description"
    >
      {children}
    </Dialog>
  );

export default Modal;
