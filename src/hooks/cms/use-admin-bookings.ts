import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import type AdminBookingDef from 'utils/shapes/cms/admin-booking-def';
import { HttpResponseCode } from 'utils/vars/commons/http';
import PaymentStatus from 'utils/vars/bookings/payment-status';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { trackLoading } from 'components/general/loading/loading-store';
import { useNotification } from 'components/general/notification';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';

const NO_BOOKINGS: AdminBookingDef[] = [];

function paymentOf(booking: AdminBookingDef) {
  if (booking.paymentStatus === PaymentStatus.PAYMENT_CONFIRMED) return 'paid';
  return booking.cardAuthorized ? 'authorized' : 'unpaid';
}

export default function useAdminBookings() {
  const { t } = useI18n();
  const { notifyError } = useNotification();
  const { data: bookings = NO_BOOKINGS, mutate } = useSWR<AdminBookingDef[]>(paths.adminBookings);

  const act = (action: 'approve' | 'reject', path: (id: number) => string) => async (id: number) => {
    const booking = (await trackLoading(mutate()))?.find(row => row.id === id);
    if (!booking) return;
    const message = t(`admin.bookings.${action}.confirm.${paymentOf(booking)}`, {
      id,
      total: formatCurrency((booking.total ?? 0) / 100),
    });
    const confirmed = await showConfirmationModal({ message }).then(() => true, () => false);
    if (!confirmed) return;
    try {
      await trackLoading(api.put(path(id)));
    } catch (error) {
      const isConflict = isAxiosError(error) && error.response?.status === HttpResponseCode.CONFLICT;
      notifyError(`admin.bookings.${action}.${isConflict ? 'conflict' : 'failed'}`);
    }
    await mutate();
  };

  const onApprove = act('approve', paths.bookingApprove);
  const onReject = act('reject', paths.bookingReject);

  return { bookings, onApprove, onReject };
}
