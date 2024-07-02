import { withAuth } from 'auth';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import { transformBooking } from 'utils/transform/book/transform-booking';
import BookingDetailsSide from 'components/bookings/details/BookingDetailsSide';
import styles from 'pages/business/bookings/BookingDetailsPage.module.css';

const BusinessBookingDetailsPage = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    id && (async () => {
      const response = await ajaxService.get(Backend.BUSINESS_BOOKINGS, id);
      const { data: bookingData } = await response;
      setBooking(transformBooking(bookingData));
    })();
  }, [id]);

  if (!booking) return null;
  return (
    <LayoutDefault>
      <div className={styles.container}>
        <aside>
          <BookingDetailsSide
            product={booking?.crew}
            booking={booking}
          />
        </aside>
        <div className={styles.content}>
          <strong>Skipper: </strong>
          <span>{booking?.crew?.name}</span>
        </div>
      </div>
    </LayoutDefault>
  );
};

export default withAuth(BusinessBookingDetailsPage);
