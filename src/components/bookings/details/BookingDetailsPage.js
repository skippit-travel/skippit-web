import { useIdToken } from 'auth';
import PropTypes from 'prop-types';
import { ajaxService } from 'actions';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { transformBooking } from 'utils/transform/booking/transform-booking';
import BookingDetailsSide from 'components/bookings/details/BookingDetailsSide';
import BookingDetailsContent from 'components/bookings/details/BookingDetailsContent';
import styles from 'components/bookings/details/BookingDetailsPage.module.scss';

const BookingDetailsPage = ({ apiPath }) => {
  const { id } = useParams();
  const { id: me } = useIdToken();
  const [booking, setBooking] = useState(null);

  let detailsUser;
  if (booking) {
    detailsUser = me === booking.crew.user.id
      ? { name: booking.user.name, photo: booking.user.photo, isClient: true }
      : { name: booking.crew.name, photo: booking.crew.user.photo, isClient: false };
  }

  useEffect(() => {
    id && (async () => {
      const response = await ajaxService.get(apiPath, id);
      const { data: bookingData } = await response;
      setBooking(transformBooking(bookingData));
    })();
  }, [id]);

  if (!booking) return null;
  return (
    <div className={styles.container}>
      <aside>
        <BookingDetailsSide
          product={booking?.crew}
          booking={booking}
        />
      </aside>
      <div className={styles.content}>
        <BookingDetailsContent
          user={detailsUser}
          conversationId={booking.conversation?.id}
          bookingDate={booking.from}
          isHighSeason={booking.isHighSeason}
          cancellation={booking.cancellation}
        />
      </div>
    </div>
  );
};

BookingDetailsPage.propTypes = {
  apiPath: PropTypes.shape({ url: PropTypes.string.isRequired, }).isRequired
};

export default BookingDetailsPage;
