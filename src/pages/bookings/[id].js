import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import styles from 'pages/bookings/BookingDetailsPage.module.css';

// export async function getServerSideProps(context) {
//   const { id } = context.params;
//   const res = await ajaxService.get(Backend.BUSINESS_BOOKINGS, id);
//   return {
//     props: {
//       data: res.data,
//     },
//   }
// }

const BookingDetailsPage = () => {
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
        <div className={styles.chat}>
          <input type="text" className={styles.input} />
        </div>
      </div>
    </LayoutDefault>
  );
};

export default BookingDetailsPage;