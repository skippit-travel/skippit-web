import { withAuth } from 'auth';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LayoutDefault from 'components/layout/LayoutDefault';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import NotFoundComponent from 'components/general/NotFoundComponent';
import styles from 'pages/book/PaymentSuccessPage.module.scss';

const PaymentSuccessPage = () => {
  const router = useRouter();
  const [booking, setBooking] = useState(undefined);

  useEffect(() => {
    if (router.query.bookingId) {
      ajaxService
        .get(Backend.BOOKINGS, router.query.bookingId)
        .then(res => setBooking(res.data))
        .catch(() => setBooking(null));
    }
  }, [router.query.bookingId]);

  if (booking === undefined) return null;
  if (!router.query.bookingId || booking === null) {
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
