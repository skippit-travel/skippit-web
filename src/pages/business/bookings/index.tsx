import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useI18n from 'i18n/use-i18n';
import LayoutDefault from 'components/layout/layout-default';
import Typography from '@mui/material/Typography';
import useBusinessBookings from 'hooks/booking/use-business-bookings';
import BusinessBookingsList from 'components/bookings/list/business-bookings-list';
import styles from 'pages/business/bookings/business-bookings-page.module.scss';

const BusinessBookingsPage = () => {
  const { t } = useI18n();
  const {
    bookings,
    pagination,
    filter,
    onApprove,
    onReject,
    onFilterChange,
    loadMore
  } = useBusinessBookings();
  return (
    <LayoutDefault isBusinessView>
      <Typography variant="h5" component="h3" gutterBottom>{t('BusinessDashboard.title')}</Typography>
      <div className={styles.container}>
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
