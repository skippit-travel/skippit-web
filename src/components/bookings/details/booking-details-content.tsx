import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { allows, formatStayDay } from 'utils/helpers/booking-helpers';
import ROUTES from 'utils/vars/routes';
import type BookingDef from 'utils/shapes/booking-def';
import type { ImageUrls } from 'utils/shapes/general/image-shape';
import Avatar from 'components/general/avatar';
import Review from 'components/general/review';
import FactList from 'components/general/fact-list';
import { placeLabel } from 'utils/helpers/location-helpers';
import ProductMain from 'components/public/product/product-main';
import ProductSection from 'components/public/product/product-section';
import CompanionBooking from 'components/bookings/details/companion-booking';
import ReviewForm from 'components/bookings/details/review-form';
import CancellationPolicy from 'components/bookings/cancellation-policy';

type Props = {
  booking: BookingDef;
  counterpart: { name: string; photo?: ImageUrls; role: string; isClient: boolean };
  onChanged: () => unknown;
};

const BookingDetailsContent = ({ booking, counterpart, onChanged }: Props) => {
  const { t, formatDate } = useI18n();
  const formatDay = (date: Date) => formatDate(date, 'EEE, d MMM yyyy');
  const messageHref = `${counterpart.isClient ? ROUTES.BUSINESS_MESSAGES : ROUTES.MESSAGES}/${booking.conversation?.id}`;
  return (
    <ProductMain>
      <ProductSection>
        <div className="flex flex-wrap items-center gap-4">
          <Avatar name={counterpart.name} photo={counterpart.photo} className="size-14 text-xl" />
          <span className="min-w-0 flex-1">
            <span className="block font-display text-xl font-semibold tracking-tight text-ink">{counterpart.name}</span>
            <span className="block text-sm text-muted">{counterpart.role}</span>
          </span>
          {booking.conversation && (
            <Link
              href={messageHref}
              className="inline-flex h-11 items-center gap-2 rounded-control border border-line px-4 text-[15px] font-semibold text-ink no-underline hover:border-ink"
            >
              <MessageCircle className="size-4" aria-hidden />
              {t('BookingDetailsContent.message')}
            </Link>
          )}
        </div>
      </ProductSection>
      {!counterpart.isClient && allows(booking, 'REVIEW') && (
        <ProductSection title={t('BookingDetailsContent.review.write')}>
          <ReviewForm booking={booking} onChanged={onChanged} />
        </ProductSection>
      )}
      {booking.review && (
        <ProductSection title={t('BookingDetailsContent.review')}>
          <Review review={booking.review} />
        </ProductSection>
      )}
      {booking.companion && (
        <ProductSection title={t('CompanionBooking.title')}>
          <CompanionBooking companion={booking.companion} isClient={counterpart.isClient} />
        </ProductSection>
      )}
      <ProductSection title={t('BookingDetailsContent.trip')}>
        <FactList
          facts={[
            { label: t('BookRequest.details.checkIn'), value: formatStayDay(formatDate, booking.from, booking.checkInTime) },
            { label: t('BookRequest.details.checkOut'), value: formatStayDay(formatDate, booking.to, booking.checkOutTime) },
            { label: t('BookRequest.details.departure'), value: booking.departure && placeLabel(booking.departure) },
            { label: t('BookRequest.details.guests'), value: booking.guests },
            { label: t('BookingDetailsContent.booking.date'), value: booking.insertedAt && formatDay(new Date(booking.insertedAt)) },
          ]}
        />
      </ProductSection>
      {booking.cancellation && (
        <ProductSection title={t('BookRequest.cancellation.title')}>
          <p className="m-0 mb-3 text-sm text-muted">{t(`BookingDetailsContent.season.${booking.isHighSeason ? 'high' : 'low'}`)}</p>
          <CancellationPolicy cancellation={booking.cancellation} />
        </ProductSection>
      )}
    </ProductMain>
  );
};

export default BookingDetailsContent;
