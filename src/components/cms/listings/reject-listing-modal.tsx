import { useState } from 'react';
import { isAxiosError } from 'actions/api';
import useI18n from 'i18n/use-i18n';
import { HttpResponseCode } from 'utils/vars/commons/http';
import Modal, { ModalActions } from 'components/layout/modal/modal';
import FieldFrame from 'components/general/inputs/field-frame';
import { controlClass } from 'components/general/inputs/control-class';
import { useNotification } from 'components/general/notification';
import { primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';

type Props = {
  onReject: (reason: string) => Promise<void>;
  onClose: () => void;
};

const RejectListingModal = ({ onReject, onClose }: Props) => {
  const { t } = useI18n();
  const { notifyError } = useNotification();
  const [reason, setReason] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const save = async () => {
    setIsSaving(true);
    try {
      await onReject(reason);
      onClose();
    } catch (error) {
      const isConflict = isAxiosError(error) && error.response?.status === HttpResponseCode.CONFLICT;
      notifyError(`AdminSkipperListing.reject.${isConflict ? 'conflict' : 'failed'}`);
      if (isConflict) onClose();
      else setIsSaving(false);
    }
  };

  return (
    <Modal open onClose={onClose} title={t('AdminSkipperListing.reject.message')} description={t('AdminSkipperListing.reject.description')} dismissible={!isSaving}>
      <form
        className="flex flex-col gap-5"
        onSubmit={event => {
          event.preventDefault();
          save();
        }}
      >
        <FieldFrame label={t('AdminSkipperListing.reject.reason')} required>
          <textarea
            name="reason"
            value={reason}
            onChange={event => setReason(event.target.value)}
            rows={5}
            maxLength={1000}
            required
            className={`${controlClass()} py-3`}
          />
        </FieldFrame>
        <ModalActions>
          <button type="button" onClick={onClose} disabled={isSaving} className={secondaryButtonClass}>{t('ConfirmModal.cancel')}</button>
          <button type="submit" disabled={isSaving || !reason.trim()} className={primaryButtonClass}>{t('AdminSkipperListing.reject')}</button>
        </ModalActions>
      </form>
    </Modal>
  );
};

export default RejectListingModal;
