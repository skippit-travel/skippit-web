import useI18n, { type Translate } from 'i18n/use-i18n';
import api from 'actions/api';
import { paths } from 'actions/paths';
import type BookingDef from 'utils/shapes/booking-def';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { trackLoading } from 'components/general/loading/loading-store';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import { useNotification } from 'components/general/notification';

function confirmMessage(t: Translate, { cancellationRefund, offer, companion }: BookingDef) {
  if (companion?.endsWithThisBooking) return t('CancelBooking.confirm.trip');
  if (cancellationRefund === undefined) return t('CancelBooking.confirm');
  if (cancellationRefund === 0) return t('CancelBooking.confirm.noRefund');
  return t('CancelBooking.confirm.refund', { refund: formatCurrency(cancellationRefund / 100), total: formatCurrency(offer.total / 100) });
}

export default function useCancelBooking(reload: () => Promise<BookingDef | undefined>) {
  const { t } = useI18n();
  const { notifyError } = useNotification();

  return async () => {
    const booking = await trackLoading(reload());
    if (!booking?.customerCanCancel) return;
    const confirmed = await showConfirmationModal({ message: confirmMessage(t, booking) }).then(() => true, () => false);
    if (!confirmed) return;
    try {
      await api.put(paths.bookingCancel(booking.id));
    } catch {
      notifyError('CancelBooking.failed');
    }
    await reload();
  };
}
