import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import Modal, { ModalActions } from 'components/layout/modal/modal';
import FieldFrame from 'components/general/inputs/field-frame';
import { controlClass } from 'components/general/inputs/control-class';
import { primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';

type Props = {
  title: string;
  description: string;
  action: string;
  onConfirm: (reason: string) => Promise<boolean>;
  onClose: () => void;
};

const ReasonModal = ({ title, description, action, onConfirm, onClose }: Props) => {
  const { t } = useI18n();
  const [reason, setReason] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const save = async () => {
    setIsSaving(true);
    if (await onConfirm(reason.trim())) onClose();
    else setIsSaving(false);
  };

  return (
    <Modal open onClose={onClose} title={title} description={description} dismissible={!isSaving}>
      <form
        className="flex flex-col gap-5"
        onSubmit={event => {
          event.preventDefault();
          save();
        }}
      >
        <FieldFrame label={t('yachts.admin.reason')} required>
          <textarea name="reason" value={reason} onChange={event => setReason(event.target.value)} rows={4} maxLength={1000} required className={`${controlClass()} py-3`} />
        </FieldFrame>
        <ModalActions>
          <button type="button" onClick={onClose} disabled={isSaving} className={secondaryButtonClass}>{t('ConfirmModal.cancel')}</button>
          <button type="submit" disabled={isSaving || !reason.trim()} className={primaryButtonClass}>{action}</button>
        </ModalActions>
      </form>
    </Modal>
  );
};

export default ReasonModal;
