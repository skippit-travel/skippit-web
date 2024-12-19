import Button from 'components/general/button';
import Modal from 'components/layout/modal/Modal';
import useWindowSize from 'hooks/general/useWindowSize';
import Typography from 'components/general/typography/Typography';
import styles from 'components/layout/modal/ConfirmModal.module.css';

type Props = {
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
};

const ConfirmModal = ({ message, confirmLabel, cancelLabel, onConfirm, onCancel }: Props) => {
  const { isMobile } = useWindowSize();
  return (
    <Modal open={true}>
      <div className={`${styles.container} ${isMobile ? styles.isMobile : ''}`}>
        <Typography variant="h4">{message}</Typography>
        <div className={styles.actions}>
          <Button color="success" variant="contained" onClick={onConfirm}>
            {confirmLabel}
          </Button>
          <Button color="error" variant="contained" onClick={onCancel}>
            {cancelLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
