import PropTypes from 'prop-types';
import { IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { SnackbarProvider, useSnackbar } from 'notistack';
import styles from 'components/general/Notification.module.scss';

const DefaultPosition = {
  vertical: 'top',
  horizontal: 'right'
}

const CloseAction = snackbarKey => {
  const { closeSnackbar } = useSnackbar();
  return (
    <IconButton onClick={() => closeSnackbar(snackbarKey)}>
      <CloseIcon sx={{color:'white'}} />
    </IconButton>
  );
}

const NotificationProvider = ({
  position = DefaultPosition,
  maxSnack = 3,
  autoHideDuration = 5000,
  children,
}) => (
  <SnackbarProvider
    maxSnack={maxSnack}
    anchorOrigin={position}
    autoHideDuration={autoHideDuration}
    action={CloseAction}
    classes={{
      containerAnchorOriginTopLeft: styles.belowHeader,
      containerAnchorOriginTopCenter: styles.belowHeader,
      containerAnchorOriginTopRight: styles.belowHeader,
    }}
  >
    {children}
  </SnackbarProvider>
);
NotificationProvider.propTypes = {
  maxSnack: PropTypes.number,
  autoHideDuration: PropTypes.number,
  position: PropTypes.shape({
    vertical: PropTypes.oneOf(['top', 'bottom']),
    horizontal: PropTypes.oneOf(['left', 'right', 'center'])
  })
}

function useNotification() {
  const { enqueueSnackbar } = useSnackbar();
  return {
    enqueueNotification: enqueueSnackbar
  }
}

export { NotificationProvider, useNotification };
