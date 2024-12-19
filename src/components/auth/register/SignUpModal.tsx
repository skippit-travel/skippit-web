import useI18n from 'i18n/useI18n';
import { useCallback } from 'react';
import { useRouter } from 'next/router';
import ROUTES from 'utils/vars/routes';
import Button from 'components/general/button';
import DialogTitle from '@mui/material/DialogTitle';
import Modal from 'components/layout/modal/Modal';
import DialogActions from '@mui/material/DialogActions';
import styles from 'components/auth/register/SignUpModal.module.css';

type Props = {
  visible: boolean;
  handleClose: () => void;
};

const SignUpModal = ({ visible, handleClose }: Props) => {
  const { t } = useI18n();
  const router = useRouter();

  const handleRegisterClick = useCallback(
    (registerType: string) => {
      if (router.pathname !== ROUTES.AUTH_REGISTER[registerType]) {
        router.push(ROUTES.AUTH_REGISTER[registerType]);
      }
      handleClose();
    },
    [router, handleClose]
  );

  return (
    <Modal open={visible} onClose={handleClose}>
      <DialogTitle id="alert-dialog-slide-title" className={styles.title}>
        {t('SignUpModal.title')}
      </DialogTitle>
      <DialogActions>
        <Button onClick={() => handleRegisterClick('user')} color="primary" variant="contained">
          {t('SignUpModal.user')}
        </Button>
        <Button onClick={() => handleRegisterClick('skipper')} color="primary" variant="contained">
          {t('SignUpModal.skipper')}
        </Button>
      </DialogActions>
    </Modal>
  );
};

export default SignUpModal;
