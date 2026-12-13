import Link from 'next/link';
import useI18n from 'i18n/use-i18n';
import { parseDateOnly } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import type BookingDef from 'utils/shapes/booking-def';
import { allows } from 'utils/helpers/booking-helpers';
import BookingBadges from 'components/bookings/booking-badges';
import { primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';

type Props = { booking: BookingDef; onApprove: () => void; onReject: () => void };

const BusinessBookingTeaser = ({ booking, onApprove, onReject }: Props) => {
  const { t, formatCurrency, formatDate } = useI18n();
  const href = `${ROUTES.BUSINESS_BOOKINGS}/${booking.id}`;
  const dates = `${formatDate(parseDateOnly(booking.from), 'd MMM')} – ${formatDate(parseDateOnly(booking.to), 'd MMM yyyy')}`;
  return (
    <article className="flex flex-col gap-4 rounded-panel border border-line p-4 font-sans sm:p-5">
      <div className="flex items-start gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <Link href={href} className="truncate font-display text-lg font-semibold tracking-tight text-ink no-underline hover:underline">
            {booking.user.name}
          </Link>
          <span className="text-sm text-muted">
            {[booking.product.name, dates, t('BusinessBookingTeaser.guests', { smart_count: booking.guests ?? 0 }), booking.departure?.name].filter(Boolean).join(' · ')}
          </span>
          <BookingBadges bookStatus={booking.bookStatus} paymentStatus={booking.paymentStatus} requireApproval={booking.requireApproval} confirmation={booking.confirmation} />
        </div>
        <div className="shrink-0 text-right">
          <span className="block font-semibold text-ink">{formatCurrency((booking.offer.total ?? 0) / 100)}</span>
          <Link href={href} className="text-xs text-muted no-underline hover:underline">#{booking.id}</Link>
        </div>
      </div>
      {(allows(booking, 'APPROVE') || allows(booking, 'REJECT')) && (
        <div className="flex flex-wrap gap-3 border-t border-line pt-4">
          {allows(booking, 'APPROVE') && <button type="button" onClick={onApprove} className={primaryButtonClass}>{t('BusinessBookingTeaser.approve')}</button>}
          {allows(booking, 'REJECT') && <button type="button" onClick={onReject} className={secondaryButtonClass}>{t('BusinessBookingTeaser.reject')}</button>}
        </div>
      )}
    </article>
  );
};

export default BusinessBookingTeaser;
