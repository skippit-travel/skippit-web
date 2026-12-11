import useI18n from 'i18n/use-i18n';
import api from 'actions/api';
import { paths } from 'actions/paths';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import { useNotification } from 'components/general/notification';

export default function useCancelBooking(bookingId: number | undefined, onChanged: () => unknown) {
  const { t } = useI18n();
  const { notifyError } = useNotification();

  return async () => {
    if (bookingId === undefined) return;
    const confirmed = await showConfirmationModal({ message: t('CancelBooking.confirm') }).then(() => true, () => false);
    if (!confirmed) return;
    try {
      await api.put(paths.bookingCancel(bookingId));
    } catch {
      notifyError('CancelBooking.failed');
    }
    await onChanged();
  };
}
