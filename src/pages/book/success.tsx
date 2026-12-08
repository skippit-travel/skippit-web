import withAuth from 'auth/withAuth';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import { paths } from 'actions/paths';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LayoutDefault from 'components/layout/LayoutDefault';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import NotFoundComponent from 'components/general/NotFoundComponent';
import type BookingDef from 'utils/shapes/BookingDef';
import styles from 'pages/book/PaymentSuccessPage.module.scss';

const PaymentSuccessPage = () => {
  const router = useRouter();
  const { bookingId } = router.query;
  const { data: booking, error, isLoading } = useSWR<BookingDef>(typeof bookingId === 'string' ? paths.booking(bookingId) : null);

  if (isLoading || (bookingId && !booking && !error)) return null;
  if (!bookingId || error || !booking) {
    return (
      <LayoutDefault>
        <NotFoundComponent />
      </LayoutDefault>
    );
  }
  return (
    <LayoutDefault>
      <div className={styles.container}>
        <CheckCircleIcon color="success" className={styles.successIcon} />
        <h1 className={styles.title}>Book request successful!</h1>
        <span className={styles.bookingNumber}>{`Order: #${router.query.bookingId}`}</span>
        <div className={styles.divider} />
        <span className={styles.bookingAmount}>{`Amount: ${formatCurrency(booking.offer.total / 100)}`}</span>
      </div>
    </LayoutDefault>
  );
};

export default withAuth(PaymentSuccessPage);
