import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { parseDateOnly } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import type BookingDef from 'utils/shapes/booking-def';
import { allows } from 'utils/helpers/booking-helpers';
import BookingBadges from 'components/bookings/booking-badges';
import BookingDay from 'components/bookings/list/booking-day';
import { secondaryButtonClass } from 'components/general/button/button-class';

type Props = { booking: BookingDef; onApprove: () => void; onReject: () => void };

const BusinessBookingTeaser = ({ booking, onApprove, onReject }: Props) => {
  const { t, formatCurrency, formatDate } = useI18n();
  const href = `${ROUTES.BUSINESS_BOOKINGS}/${booking.id}`;
  const dates = `${formatDate(parseDateOnly(booking.from), 'd MMM')} – ${formatDate(parseDateOnly(booking.to), 'd MMM yyyy')}`;
  const canApprove = allows(booking, 'APPROVE');
  const canReject = allows(booking, 'REJECT');
  return (
    <article className="grid grid-cols-[auto_1fr_auto] items-start gap-3 border-b border-line py-5 sm:gap-5 lg:grid-cols-[auto_1fr_auto_14rem] lg:items-center">
      <BookingDay day={booking.from} />
      <div className="flex min-w-0 flex-col items-start gap-1.5 wrap-anywhere">
        <Link href={href} className="font-display text-lg font-bold tracking-tight text-ink hover:underline">
          {booking.user.name}
        </Link>
        <span className="text-sm text-muted">
          {[booking.product.name, dates, t('BusinessBookingTeaser.guests', { smart_count: booking.guests }), booking.departure?.name]
            .filter(Boolean)
            .join(' · ')}
        </span>
        <BookingBadges
          bookStatus={booking.bookStatus}
          paymentStatus={booking.paymentStatus}
          requireApproval={booking.requireApproval}
          confirmation={booking.confirmation}
        />
      </div>
      <div className="text-right">
        <span className="block font-bold tabular-nums text-ink">{formatCurrency(booking.offer.total / 100)}</span>
        <Link href={href} className="text-sm text-muted hover:underline">
          #{booking.id}
        </Link>
      </div>
      <div className="col-span-full flex flex-wrap items-center justify-end gap-2 lg:col-span-1">
        {canApprove && (
          <button
            type="button"
            onClick={onApprove}
            className="h-11 cursor-pointer rounded-control bg-ink px-5 font-bold text-white hover:bg-ink-hover"
          >
            {t('BusinessBookingTeaser.approve')}
          </button>
        )}
        {canReject && (
          <button type="button" onClick={onReject} className={secondaryButtonClass}>
            {t('BusinessBookingTeaser.reject')}
          </button>
        )}
        {!canApprove && !canReject && (
          <Link href={href} className="inline-flex items-center gap-1 font-bold text-ink hover:underline">
            {t('BookingDetails.view')} <ChevronRight className="size-4" aria-hidden />
          </Link>
        )}
      </div>
    </article>
  );
};

export default BusinessBookingTeaser;
