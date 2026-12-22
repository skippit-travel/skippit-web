import useSWR from 'swr';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { CircleAlert, CircleCheck } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import ROUTES from 'utils/vars/routes';
import type BookingDef from 'utils/shapes/booking-def';
import BookingStatus from 'utils/vars/bookings/booking-status';
import { paysForTrip } from 'utils/helpers/booking-helpers';
import LayoutDefault from 'components/layout/layout-default';
import NotFoundComponent from 'components/general/not-found-component';

const PaymentSuccessPage = () => {
  const { t, formatCurrency } = useI18n();
  const { bookingId } = useRouter().query;
  const { data: booking, error, isLoading } = useSWR<BookingDef>(typeof bookingId === 'string' ? paths.booking(bookingId) : null);

  if (isLoading || (bookingId && !booking && !error)) return null;
  if (!bookingId || error || !booking) {
    return (
      <LayoutDefault>
        <NotFoundComponent />
      </LayoutDefault>
    );
  }
  const { companion } = booking;
  const isUndecidedTrip = companion?.endsWithThisBooking && [booking, companion].some(side => side.bookStatus === BookingStatus.APPROVAL_PENDING);
  const failed = booking.confirmation === 'FAILED' || booking.confirmation === 'CANCELED';
  const successTexts = () => {
    if (failed) return 'BookSuccess.failed';
    if (booking.bookStatus !== BookingStatus.APPROVED || isUndecidedTrip) return 'BookSuccess';
    return booking.confirmation === 'PENDING' || companion?.endsWithThisBooking ? 'BookSuccess.pending' : 'BookSuccess.confirmed';
  };
  const texts = successTexts();
  const Icon = failed ? CircleAlert : CircleCheck;
  const description = isUndecidedTrip && texts === 'BookSuccess' ? 'BookSuccess.trip.description' : `${texts}.description`;
  return (
    <LayoutDefault>
      <div className="mx-auto flex w-full max-w-md flex-col items-center py-10 text-center">
        <Icon className={`size-16 ${failed ? 'text-danger' : 'text-primary'}`} strokeWidth={1.5} aria-hidden />
        <h1 className="m-0 mt-6 font-display text-4xl font-semibold tracking-tight text-ink">{t(`${texts}.title`)}</h1>
        <p className="m-0 mt-3 text-[15px] text-muted">{t(description)}</p>
        <dl className="m-0 mt-8 w-full rounded-panel bg-tint p-5 text-[15px]">
          <div className="flex justify-between gap-4 py-1">
            <dt className="text-muted">{t('BookSuccess.booking')}</dt>
            <dd className="m-0 font-semibold text-ink">{companion && paysForTrip(booking) ? `#${booking.id}, #${companion.id}` : `#${booking.id}`}</dd>
          </div>
          <div className="flex justify-between gap-4 py-1">
            <dt className="text-muted">{t('BookSuccess.amount')}</dt>
            <dd className="m-0 font-semibold text-ink">{formatCurrency((booking.paymentTotal ?? booking.offer.total) / 100)}</dd>
          </div>
        </dl>
        <Link
          href={`${ROUTES.TRIPS}/${booking.id}`}
          className="mt-8 inline-flex h-12 items-center rounded-control bg-primary px-8 text-base font-semibold text-white no-underline hover:bg-primary-hover"
        >
          {t('BookSuccess.view')}
        </Link>
      </div>
    </LayoutDefault>
  );
};

export default withAuth(PaymentSuccessPage);
