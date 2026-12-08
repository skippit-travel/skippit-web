import useI18n from 'i18n/use-i18n';
import Button from '@mui/material/Button';
import Modal from 'components/layout/modal/modal';
import Typography from '@mui/material/Typography';
import styles from 'components/layout/modal/confirm-modal.module.scss';

type Props = {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

const ConfirmModal = ({ message, onConfirm, onCancel }: Props) => {
  const { t } = useI18n();
  return (
    <Modal open={true}>
      <div className={styles.container}>
        <Typography variant="h4">{message}</Typography>
        <div className={styles.actions}>
          <Button color="success" variant="contained" onClick={onConfirm}>
            {t('ConfirmModal.confirm')}
          </Button>
          <Button color="error" variant="contained" onClick={onCancel}>
            {t('ConfirmModal.cancel')}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
