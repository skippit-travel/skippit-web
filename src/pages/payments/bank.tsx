import useSWR from 'swr';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { Lock } from 'lucide-react';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { paysForTrip } from 'utils/helpers/booking-helpers';
import type BookingDef from 'utils/shapes/booking-def';
import Alert from 'components/general/alert';
import LayoutDefault from 'components/layout/layout-default';
import LayoutTitle from 'components/layout/layout-title';

type DropinInstance = { requestPaymentMethod: () => Promise<{ nonce: string }>; clearSelectedPaymentMethod: () => void };
type PaymentFailure = 'declined' | 'notPayable' | 'unconfirmed';

const DropIn = dynamic(import('braintree-web-drop-in-react'), { ssr: false });

const BankPage = () => {
  const { query } = useRouter();
  return (
    <LayoutDefault>
      <BankForm key={String(query.bookingId)} />
    </LayoutDefault>
  );
};

const BankForm = () => {
  const { t, locale, formatCurrency } = useI18n();
  const router = useRouter();
  const { bookingId } = router.query;
  const { data: booking, mutate: refreshBooking } = useSWR<BookingDef>(typeof bookingId === 'string' ? paths.booking(bookingId) : null);
  const { data: clientToken, error: tokenError } = useSWR<string>(paths.braintreeClientToken);
  const [instance, setInstance] = useState<DropinInstance>();
  const [failure, setFailure] = useState<PaymentFailure>();
  const [paying, setPaying] = useState(false);

  const onPaid = () => refreshBooking().finally(() => router.push({ pathname: ROUTES.BOOK_SUCCESS, query: router.query }));

  const onBuy = () => {
    if (!instance || paying) return;
    setFailure(undefined);
    setPaying(true);
    instance.requestPaymentMethod().then(
      ({ nonce }) =>
        api
          .post(paths.braintreeCheckout, {}, { params: { bookingId, nonce } })
          .then(
            onPaid,
            (error: unknown) => {
              setFailure(paymentFailure(error));
              setPaying(false);
              instance.clearSelectedPaymentMethod();
            }
          ),
      () => setPaying(false)
    );
  };

  return (
    <div className="mx-auto w-full max-w-lg">
      <LayoutTitle title={t('BankPage.title')} />
      {booking && (
        <div className="mb-6 rounded-panel bg-tint p-5 text-[15px]">
          <dl className="m-0 flex justify-between gap-4">
            <dt className="text-muted">{t(paysForTrip(booking) ? 'BookTrip.total' : 'BookSuccess.amount')}</dt>
            <dd className="m-0 font-semibold text-ink">{formatCurrency((booking.paymentTotal ?? booking.offer.total) / 100)}</dd>
          </dl>
          {paysForTrip(booking) && <p className="m-0 mt-2 text-muted">{t(booking.paymentDueAt ? 'BankPage.trip.charged' : 'BankPage.trip.held')}</p>}
        </div>
      )}
      {tokenError && <Alert tone="error">{t('BankPage.unavailable')}</Alert>}
      {clientToken && (
        <>
          <DropIn options={{ authorization: clientToken, card: { cardholderName: { required: true } }, ...(locale === 'el' && { locale: 'el_GR' }) }} onInstance={inst => setInstance(inst)} />
          {failure && <Alert tone="error">{t(`BankPage.${failure}`)}</Alert>}
          <button
            type="button"
            onClick={onBuy}
            disabled={!instance || paying}
            className="mt-6 h-12 w-full cursor-pointer rounded-control border-0 bg-primary font-sans text-base font-semibold text-white hover:bg-primary-hover disabled:cursor-default disabled:bg-tint-strong disabled:text-muted"
          >
            {t('BankPage.pay')}
          </button>
          <p className="m-0 mt-4 flex items-center justify-center gap-1.5 text-sm text-muted">
            <Lock className="size-3.5" aria-hidden />
            {t('BankPage.secure')}
          </p>
        </>
      )}
    </div>
  );
};

const paymentFailure = (error: unknown): PaymentFailure => {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  if (status === HttpResponseCode.PAYMENT_REQUIRED) return 'declined';
  if (status === HttpResponseCode.CONFLICT || status === HttpResponseCode.NOT_FOUND) return 'notPayable';
  return 'unconfirmed';
};

export default BankPage;
