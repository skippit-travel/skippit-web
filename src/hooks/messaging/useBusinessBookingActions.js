import useI18n from 'i18n/useI18n';
import { Backend, ajaxService } from 'actions';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';

async function showConfirmation(message, t) {
  return showConfirmationModal({
    message: t(message),
    confirmLabel: t('ConfirmModal.confirm'),
    cancelLabel: t('ConfirmModal.cancel'),
  });
}

export default function useBusinessBookingActions(bookingId, updateBooking) {
  const { t } = useI18n();

  const onApprove = async () => {
    await showConfirmation('BusinessBookingActions.approve.confirm', t);
    const res = await ajaxService.put(Backend.BOOKINGS_APPROVE(bookingId));
    updateBooking(booking => ({ ...booking, bookStatus: res.data.bookStatus }));
  };

  const onReject = async () => {
    await showConfirmation('BusinessBookingActions.reject.confirm', t);
    const res = await ajaxService.put(Backend.BOOKINGS_REJECT(bookingId));
    updateBooking(booking => ({ ...booking, bookStatus: res.data.bookStatus }));
  };

  const onCancel = async () => {
    await showConfirmation('BusinessBookingActions.cancel.confirm', t);
    const res = await ajaxService.put(Backend.BOOKINGS_CANCEL(bookingId));
    updateBooking(booking => ({ ...booking, bookStatus: res.data.bookStatus }));
  };

  return [onApprove, onReject, onCancel];
}