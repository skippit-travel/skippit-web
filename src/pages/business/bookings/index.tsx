import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useI18n from 'i18n/use-i18n';
import LayoutDefault from 'components/layout/layout-default';
import LayoutTitle from 'components/layout/layout-title';
import useBusinessBookings from 'hooks/booking/use-business-bookings';
import BusinessBookingsList from 'components/bookings/list/business-bookings-list';

const BusinessBookingsPage = () => {
  const { t } = useI18n();
  const { bookings, pagination, filter, onApprove, onReject, onFilterChange, loadMore } = useBusinessBookings();
  return (
    <LayoutDefault isBusinessView>
      <div className="mx-auto w-full max-w-3xl">
        <LayoutTitle title={t('BusinessDashboard.title')} />
        <BusinessBookingsList
          data={bookings}
          pagination={pagination}
          filter={filter}
          onFilterChange={onFilterChange}
          loadMore={loadMore}
          onApprove={onApprove}
          onReject={onReject}
        />
      </div>
    </LayoutDefault>
  );
};

export default withAuth(BusinessBookingsPage, [Permission.BUSINESS]);
