import useI18n from 'i18n/use-i18n';
import BookingStatus from 'utils/vars/bookings/booking-status';
import type * as Api from 'utils/shapes/api-types';
import { getClassForBookingStatus, getClassForPaymentStatus, isUnpaidInstant } from 'utils/helpers/booking-helpers';

const toneClasses: Record<string, string> = {
  success: 'bg-ink text-white',
  warning: 'bg-tint-strong text-ink',
  error: 'bg-danger-tint text-danger',
  primary: 'bg-tint text-ink',
};

const confirmationTones: Record<Api.BookingConfirmation, string> = {
  PENDING: 'warning',
  CONFIRMED: 'success',
  FAILED: 'error',
  CANCELED: 'error',
};

type Props = { bookStatus: string; paymentStatus?: string; requireApproval?: boolean; confirmation?: Api.BookingConfirmation };

const BookingBadges = ({ bookStatus, paymentStatus, requireApproval, confirmation }: Props) => {
  const { t } = useI18n();
  const waitsOnClosedBooking = confirmation === 'PENDING' && (bookStatus === BookingStatus.CANCELED || bookStatus === BookingStatus.REJECTED);
  const badges = [
    !isUnpaidInstant({ bookStatus, requireApproval }) && { status: bookStatus, tone: getClassForBookingStatus(bookStatus) },
    paymentStatus && { status: paymentStatus, tone: getClassForPaymentStatus(paymentStatus) },
    confirmation && !waitsOnClosedBooking && { status: `BookingConfirmation.${confirmation}`, tone: confirmationTones[confirmation] },
  ].filter(badge => !!badge);
  return (
    <span className="flex flex-wrap gap-2">
      {badges.map(badge => (
        <span key={badge.status} className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${toneClasses[badge.tone]}`}>
          {t(badge.status)}
        </span>
      ))}
    </span>
  );
};

export default BookingBadges;
