import useI18n from 'i18n/use-i18n';
import { getClassForBookingStatus, getClassForPaymentStatus } from 'utils/helpers/booking-helpers';

const toneClasses: Record<string, string> = {
  success: 'bg-tint text-primary',
  warning: 'bg-tint-strong text-ink',
  error: 'bg-danger-tint text-danger',
  primary: 'bg-tint text-ink',
};

type Props = { bookStatus?: string; paymentStatus?: string };

const BookingBadges = ({ bookStatus, paymentStatus }: Props) => {
  const { t } = useI18n();
  const badges = [
    bookStatus && { status: bookStatus, tone: getClassForBookingStatus(bookStatus) },
    paymentStatus && { status: paymentStatus, tone: getClassForPaymentStatus(paymentStatus) },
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
