import Link from 'next/link';
import useI18n from 'i18n/use-i18n';
import { formatStayDay } from 'utils/helpers/booking-helpers';
import { placeLabel } from 'utils/helpers/location-helpers';
import ROUTES from 'utils/vars/routes';
import type BookingDef from 'utils/shapes/booking-def';
import BookingBadges from 'components/bookings/booking-badges';
import OfferBreakdown from 'components/public/book/offer-breakdown';
import ProductSummary from 'components/public/product/product-summary';
import BusinessBookingActions from 'components/messaging/business-booking-actions';

type Props = {
  booking: BookingDef;
  isBusiness: boolean;
  onApprove: () => void;
  onReject: () => void;
  onCancel: () => void;
};

const BookingDetails = ({ booking, isBusiness, onApprove, onReject, onCancel }: Props) => {
  const { t, formatDate } = useI18n();
  const productHref = `${'user' in booking.product ? ROUTES.PROFILES : ROUTES.YACHTS}/${booking.product.id}`;
  const facts = [
    { label: t('BookRequest.details.checkIn'), value: formatStayDay(formatDate, booking.from, booking.checkInTime) },
    { label: t('BookRequest.details.checkOut'), value: formatStayDay(formatDate, booking.to, booking.checkOutTime) },
    { label: t('BookRequest.details.departure'), value: booking.departure && placeLabel(booking.departure) },
    { label: t('BookRequest.details.guests'), value: booking.guests },
  ];
  return (
    <div className="flex flex-col gap-6 font-sans text-body">
      <div className="flex flex-col gap-2">
        <h2 className="m-0 font-display text-xl font-semibold tracking-tight text-ink">{t('BookingDetailsSide.booking', { bookingId: booking.id })}</h2>
        <BookingBadges bookStatus={booking.bookStatus} paymentStatus={booking.paymentStatus} requireApproval={booking.requireApproval} />
      </div>
      <ProductSummary product={booking.product} href={productHref} />
      <dl className="m-0 flex flex-col gap-2 border-t border-line pt-5 text-[15px]">
        {facts.filter(fact => fact.value != null).map(fact => (
          <div key={fact.label} className="flex justify-between gap-4">
            <dt className="text-muted">{fact.label}</dt>
            <dd className="m-0 font-medium text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-line pt-5">
        <h3 className="m-0 mb-3 font-display text-lg font-semibold tracking-tight text-ink">{t('OverviewOffer.offer')}</h3>
        <OfferBreakdown from={booking.from} to={booking.to} offer={booking.offer} />
      </div>
      {isBusiness && <BusinessBookingActions booking={booking} onApprove={onApprove} onReject={onReject} onCancel={onCancel} />}
      <Link
        href={`${isBusiness ? ROUTES.BUSINESS_BOOKINGS : ROUTES.TRIPS}/${booking.id}`}
        className="text-[15px] font-semibold text-primary no-underline hover:underline"
      >
        {t('BookingDetails.view')}
      </Link>
    </div>
  );
};

export default BookingDetails;
