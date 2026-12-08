import useI18n from 'i18n/useI18n';
import Button from 'components/general/button';
import Modal from 'components/layout/modal/Modal';
import useWindowSize from 'hooks/general/useWindowSize';
import Typography from 'components/general/typography/Typography';
import styles from 'components/layout/modal/ConfirmModal.module.scss';

type Props = {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

const ConfirmModal = ({ message, onConfirm, onCancel }: Props) => {
  const { t } = useI18n();
  const { isMobile } = useWindowSize();
  return (
    <Modal open={true}>
      <div className={`${styles.container} ${isMobile ? styles.isMobile : ''}`}>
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
