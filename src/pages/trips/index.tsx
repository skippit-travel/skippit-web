import useI18n from 'i18n/use-i18n';
import withAuth from 'auth/with-auth';
import useUserBookings from 'hooks/booking/use-user-bookings';
import LayoutDefault from 'components/layout/layout-default';
import Typography from '@mui/material/Typography';
import UserBookingsList from 'components/bookings/list/user-bookings-list';

const UserBookingsPage = () => {
  const { t } = useI18n();
  const { bookings, pagination, loadMore } = useUserBookings();
  return (
    <LayoutDefault>
      <Typography variant="h5" component="h3" gutterBottom>{t('UserBookingsPage.title')}</Typography>
      <UserBookingsList data={bookings} pagination={pagination} loadMore={loadMore} />
    </LayoutDefault>
  );
};

export default withAuth(UserBookingsPage);