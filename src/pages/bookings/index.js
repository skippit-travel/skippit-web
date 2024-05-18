import useI18n from 'i18n/useI18n';
import { withAuth } from 'auth';
import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import UserBookingsList from 'components/user/booking/UserBookingsList';

const UserBookingsPage = () => {
  const { t } = useI18n();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const response = ajaxService.get(Backend.USER_BOOKINGS);
      const { data: bookingData } = await response;
      setBookings(bookingData);
    };

    fetchBookings();
  }, []);

  return (
    <LayoutDefault>
      <Typography variant="h5" component="h3" gutterBottom>{t('UserBookingsPage.title')}</Typography>
      <UserBookingsList data={bookings} />
    </LayoutDefault>
  );
};

export default withAuth(UserBookingsPage);