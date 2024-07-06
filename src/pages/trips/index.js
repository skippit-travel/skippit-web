import useI18n from 'i18n/useI18n';
import { withAuth } from 'auth';
import useUserBookings from 'hooks/booking/useUserBookings';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import UserBookingsList from 'components/bookings/list/UserBookingsList';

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