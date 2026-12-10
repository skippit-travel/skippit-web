import useI18n from 'i18n/use-i18n';
import api from 'actions/api';
import { paths } from 'actions/paths';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import { useNotification } from 'components/general/notification';

export default function useBusinessBookingActions(bookingId: number | undefined, onChanged: () => unknown) {
  const { t } = useI18n();
  const { notifyError } = useNotification();

  const act = (action: 'approve' | 'reject' | 'cancel', path: (id: number) => string) => async () => {
    if (bookingId === undefined) return;
    const confirmed = await showConfirmationModal({ message: t(`BusinessBookingActions.${action}.confirm`) }).then(() => true, () => false);
    if (!confirmed) return;
    try {
      await api.put(path(bookingId));
    } catch {
      notifyError(`BusinessBookingActions.${action}.failed`);
      return;
    }
    await onChanged();
  };

  return [
    act('approve', paths.bookingApprove),
    act('reject', paths.bookingReject),
    act('cancel', paths.bookingCancel),
  ];
}
