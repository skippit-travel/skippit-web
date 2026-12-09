import useI18n from 'i18n/use-i18n';
import Modal, { ModalActions } from 'components/layout/modal/modal';
import { primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';

type Props = {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

const ConfirmModal = ({ message, onConfirm, onCancel }: Props) => {
  const { t } = useI18n();
  return (
    <Modal open onClose={onCancel} title={message}>
      <ModalActions>
        <button type="button" onClick={onCancel} className={secondaryButtonClass}>{t('ConfirmModal.cancel')}</button>
        <button type="button" onClick={onConfirm} className={primaryButtonClass}>{t('ConfirmModal.confirm')}</button>
      </ModalActions>
    </Modal>
  );
};

export default ConfirmModal;
