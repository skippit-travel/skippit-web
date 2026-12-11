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

type Action = 'approve' | 'reject' | 'nausys';

const NO_BOOKINGS: AdminBookingDef[] = [];

function paymentOf(booking: AdminBookingDef) {
  if (booking.paymentStatus === PaymentStatus.PAYMENT_CONFIRMED) return 'paid';
  return booking.cardAuthorized ? 'authorized' : 'unpaid';
}

export default function useAdminBookings() {
  const { t } = useI18n();
  const { notifyError } = useNotification();
  const { data: bookings = NO_BOOKINGS, mutate } = useSWR<AdminBookingDef[]>(paths.adminBookings);

  const confirmation = (action: Action, booking: AdminBookingDef, companion?: AdminBookingDef) => {
    const texts = { id: booking.id, companionId: companion?.id, total: formatCurrency((booking.total ?? 0) / 100) };
    const question = t(`admin.bookings.${action}.confirm.${paymentOf(booking)}`, texts);
    if (action === 'nausys') return question;
    if (action === 'reject') return companion ? `${question} ${t('admin.bookings.reject.trip', texts)}` : question;

    if (companion?.bookStatus === BookingStatus.APPROVAL_PENDING) {
      const trip = t('admin.bookings.approve.confirm.trip', texts);
      return booking.booksAtNausys ? `${trip} ${t('admin.bookings.approve.nausys.unpaid')}` : trip;
    }
    const yacht = [booking, companion].find(side => side?.booksAtNausys);
    const approval = companion ? t('admin.bookings.approve.confirm.tripLast', texts) : question;
    return yacht ? `${approval} ${t(`admin.bookings.approve.nausys.${paymentOf(yacht)}`)}` : approval;
  };

  const act = (action: Action, send: (id: number) => Promise<unknown>) => async (id: number) => {
    const rows = await trackLoading(mutate());
    const booking = rows?.find(row => row.id === id);
    if (!booking) return;
    const companion = rows?.find(row => row.id === booking.companionId);
    const confirmed = await showConfirmationModal({ message: confirmation(action, booking, companion) }).then(() => true, () => false);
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
