import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import type AdminBookingDef from 'utils/shapes/cms/admin-booking-def';
import { HttpResponseCode } from 'utils/vars/commons/http';
import BookingStatus from 'utils/vars/bookings/booking-status';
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

  const act = (action: 'approve' | 'reject' | 'nausys', send: (id: number) => Promise<unknown>) => async (id: number) => {
    const booking = (await trackLoading(mutate()))?.find(row => row.id === id);
    if (!booking) return;
    const isFirstOfTrip = action === 'approve' && booking.companionStatus === BookingStatus.APPROVAL_PENDING;
    const payment = isFirstOfTrip ? 'trip' : paymentOf(booking);
    const question = t(`admin.bookings.${action}.confirm.${payment}`, {
      id,
      companionId: booking.companionId,
      total: formatCurrency((booking.total ?? 0) / 100),
    });
    const isBookedAtNausys = action === 'approve' && booking.booksAtNausys;
    const message = isBookedAtNausys ? `${question} ${t(`admin.bookings.approve.nausys.${payment}`)}` : question;
    const confirmed = await showConfirmationModal({ message }).then(() => true, () => false);
    if (!confirmed) return;
    try {
      await trackLoading(send(id));
    } catch (error) {
      const status = isAxiosError(error) ? error.response?.status : undefined;
      if (status === HttpResponseCode.FAILED_DEPENDENCY) notifyError('admin.bookings.nausys.refused');
      else notifyError(`admin.bookings.${action}.${status === HttpResponseCode.CONFLICT ? 'conflict' : 'failed'}`);
    }
    await mutate();
  };

  const onApprove = act('approve', id => api.put(paths.bookingApprove(id)));
  const onReject = act('reject', id => api.put(paths.bookingReject(id)));
  const onBookAtNausys = act('nausys', id => api.post(paths.adminBookingNausys(id)));

  return { bookings, onApprove, onReject, onBookAtNausys };
}
