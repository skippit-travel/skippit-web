import useI18n from 'i18n/use-i18n';
import withAuth from 'auth/with-auth';
import useUserBookings from 'hooks/booking/use-user-bookings';
import LayoutDefault from 'components/layout/layout-default';
import LayoutTitle from 'components/layout/layout-title';
import UserBookingsList from 'components/bookings/list/user-bookings-list';

const UserBookingsPage = () => {
  const { t } = useI18n();
  const { bookings, pagination, loadMore, failed, retry } = useUserBookings();
  return (
    <LayoutDefault>
      <div className="mx-auto w-full max-w-5xl">
        <LayoutTitle title={t('UserBookingsPage.title')} />
        <UserBookingsList data={bookings} pagination={pagination} loadMore={loadMore} failed={failed} retry={() => retry()} />
      </div>
    </LayoutDefault>
  );
};

export default withAuth(UserBookingsPage);
