import useSWR from 'swr';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useI18n from 'i18n/use-i18n';
import { useIdToken } from 'auth/auth-store';
import useCancelBooking from 'hooks/booking/use-cancel-booking';
import ROUTES from 'utils/vars/routes';
import type BookingDef from 'utils/shapes/booking-def';
import { transformBooking } from 'utils/transform/booking/transform-booking';
import { allows, paysForTrip } from 'utils/helpers/booking-helpers';
import Alert from 'components/general/alert';
import BookingBadges from 'components/bookings/booking-badges';
import RefundStatus from 'components/bookings/refund-status';
import OverviewOffer from 'components/public/book/overview/overview-offer';
import BookingDetailsContent from 'components/bookings/details/booking-details-content';

type Props = { path: (id: string) => string };

const BookingDetailsPage = ({ path }: Props) => {
  const { t, locale, formatCurrency, formatDate } = useI18n();
  const params = useParams();
  const { id: me } = useIdToken();
  const { data, mutate } = useSWR<BookingDef>(typeof params?.id === 'string' ? [path(params.id), { locale }] : null);
  const booking = data && transformBooking(data);
  const onCancel = useCancelBooking(mutate);

  if (!booking) return null;
  const productUser = 'user' in booking.product ? booking.product.user : undefined;
  const isClient = me === productUser?.id;
  const counterpart = isClient
    ? { name: booking.user.name ?? '', photo: booking.user.photo, role: t('BookingDetailsContent.client'), isClient }
    : { name: booking.product.name, photo: productUser?.photo, role: t(productUser ? 'ProductSummary.skipper' : 'ProductSummary.yacht'), isClient };
  const paymentDueText = () => {
    if (isClient) return 'PaymentDue.host';
    return booking.companion?.endsWithThisBooking ? 'PaymentDue.trip' : 'PaymentDue';
  };
  const productHref = `${'user' in booking.product ? ROUTES.PROFILES : ROUTES.YACHTS}/${booking.product.id}`;

  return (
    <>
      <div className="mb-8 flex flex-col gap-3">
        <h1 className="m-0 font-display text-4xl font-semibold tracking-tight text-ink">{t('BookingDetailsSide.booking', { bookingId: booking.id })}</h1>
        <BookingBadges bookStatus={booking.bookStatus} paymentStatus={booking.paymentStatus} requireApproval={booking.requireApproval} confirmation={booking.confirmation} />
        <RefundStatus refundAmount={booking.refundAmount} refundedAt={booking.refundedAt} />
        {booking.paymentDueAt && (
          <Alert tone="error">{t(paymentDueText(), { date: formatDate(new Date(booking.paymentDueAt), 'EEE, d MMM yyyy, HH:mm') })}</Alert>
        )}
      </div>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
        <BookingDetailsContent booking={booking} counterpart={counterpart} onChanged={mutate} />
        <aside className="max-lg:order-first lg:sticky lg:top-6">
          <OverviewOffer from={booking.from} to={booking.to} product={booking.product} productHref={productHref} offer={booking.offer} breakdown={booking.breakdown} />
          {me === booking.user.id && allows(booking, 'PAY') && (
            <>
              {paysForTrip(data) && (
                <p className="m-0 mt-4 text-[15px] text-muted">{t('PaymentDue.total', { total: formatCurrency((data.paymentTotal ?? 0) / 100) })}</p>
              )}
              <Link
                href={{ pathname: ROUTES.PAYMENTS_BANK, query: { bookingId: booking.id } }}
                className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-control bg-primary text-[15px] font-semibold text-white no-underline hover:bg-primary-hover"
              >
                {t('BankPage.pay')}
              </Link>
            </>
          )}
          {me === booking.user.id && allows(booking, 'CANCEL') && (
            <button
              type="button"
              onClick={onCancel}
              className="mt-4 h-11 w-full cursor-pointer rounded-control border border-danger/40 bg-white font-sans text-[15px] font-semibold text-danger hover:bg-danger-tint"
            >
              {t('CancelBooking.cancel')}
            </button>
          )}
        </aside>
      </div>
    </>
  );
};

export default BookingDetailsPage;
