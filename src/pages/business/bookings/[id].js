import { withAuth } from 'auth';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import styles from 'pages/business/bookings/BookingDetailsPage.module.css';

const BusinessBookingDetailsPage = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState();

  useEffect(() => {
    const fetchBooking = async () => {
      const response = await ajaxService.get(Backend.BUSINESS_BOOKINGS, id);
      const { data: bookingData } = await response;
      setBooking(bookingData);
    };

    fetchBooking();
  }, [id]);

  return (
    <LayoutDefault hideFooter>
      <div className={styles.content}>
        <div className={styles.details}>
          <strong>Skipper: </strong>
          <span>{booking?.crew?.name}</span>
        </div>
      </div>
    </LayoutDefault>
  );
};

export default withAuth(BusinessBookingDetailsPage);