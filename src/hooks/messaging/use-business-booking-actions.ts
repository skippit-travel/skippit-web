import useI18n from 'i18n/use-i18n';
import api from 'actions/api';
import { paths } from 'actions/paths';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';

export default function useBusinessBookingActions(bookingId: number | undefined, onChanged: () => unknown) {
  const { t } = useI18n();

  const act = (message: string, path: (id: number) => string) => async () => {
    if (bookingId === undefined) return;
    await showConfirmationModal({ message: t(message) });
    await api.put(path(bookingId));
    await onChanged();
  };

  return [
    act('BusinessBookingActions.approve.confirm', paths.bookingApprove),
    act('BusinessBookingActions.reject.confirm', paths.bookingReject),
    act('BusinessBookingActions.cancel.confirm', paths.bookingCancel),
  ];
}
