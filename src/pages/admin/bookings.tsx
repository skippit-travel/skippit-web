import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useAdminBookings from 'hooks/cms/use-admin-bookings';
import LayoutCms from 'components/layout/cms/layout-cms';
import BookingsTable from 'components/cms/bookings-table';

const AdminBookingsPage = () => {
  const { t } = useI18n();
  const { bookings, onApprove, onReject, onBookWithSupplier } = useAdminBookings();
  return (
    <LayoutCms title={t('admin.nav.bookings')}>
      <BookingsTable bookings={bookings} onApprove={onApprove} onReject={onReject} onBookWithSupplier={onBookWithSupplier} />
    </LayoutCms>
  );
};

export default withAuth(AdminBookingsPage, [Permission.ADMIN]);
