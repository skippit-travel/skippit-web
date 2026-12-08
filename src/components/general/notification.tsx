import { IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import type { ReactNode } from 'react';
import { SnackbarProvider, useSnackbar, type SnackbarKey, type SnackbarOrigin } from 'notistack';
import styles from 'components/general/notification.module.scss';

const DefaultPosition: SnackbarOrigin = {
  vertical: 'top',
  horizontal: 'right',
};

const CloseAction = (snackbarKey: SnackbarKey) => {
  const { closeSnackbar } = useSnackbar();
  return (
    <IconButton onClick={() => closeSnackbar(snackbarKey)}>
      <CloseIcon sx={{color:'white'}} />
    </IconButton>
  );
};

type Props = { position?: SnackbarOrigin; maxSnack?: number; autoHideDuration?: number; children: ReactNode };

const NotificationProvider = ({
  position = DefaultPosition,
  maxSnack = 3,
  autoHideDuration = 5000,
  children,
}: Props) => (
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

function useNotification() {
  const { enqueueSnackbar } = useSnackbar();
  return {
    enqueueNotification: enqueueSnackbar
  }
}

export { NotificationProvider, useNotification };
