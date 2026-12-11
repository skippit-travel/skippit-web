import Image from 'next/image';
import Link from 'next/link';
import useI18n from 'i18n/use-i18n';
import { format, parseDateOnly } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import type BookingDef from 'utils/shapes/booking-def';
import { getProductThumbnail } from 'utils/media-utils';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import BookingBadges from 'components/bookings/booking-badges';

const UserBookingTeaser = ({ booking }: { booking: BookingDef }) => {
  const { t } = useI18n();
  const dates = `${format(parseDateOnly(booking.from), 'd MMM')} – ${format(parseDateOnly(booking.to), 'd MMM yyyy')}`;
  return (
    <Link
      href={`${ROUTES.TRIPS}/${booking.id}`}
      className="flex items-center gap-4 rounded-panel border border-line p-4 text-body no-underline transition-colors hover:border-ink sm:gap-5"
    >
      <span className="relative size-16 shrink-0 overflow-hidden rounded-control bg-tint sm:size-20">
        <Image src={getProductThumbnail(booking.product)} alt="" fill sizes="80px" className="object-cover" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="truncate font-display text-lg font-semibold tracking-tight text-ink">{booking.product.name}</span>
        <span className="text-sm text-muted">
          {[dates, t('BusinessBookingTeaser.guests', { smart_count: booking.guests ?? 0 })].join(' · ')}
        </span>
        <BookingBadges bookStatus={booking.bookStatus} paymentStatus={booking.paymentStatus} requireApproval={booking.requireApproval} />
      </span>
      <span className="shrink-0 self-start text-right">
        <span className="block font-semibold text-ink">{formatCurrency((booking.offer.total ?? 0) / 100)}</span>
        <span className="block text-xs text-muted">#{booking.id}</span>
      </span>
    </Link>
  );
};

export default UserBookingTeaser;
