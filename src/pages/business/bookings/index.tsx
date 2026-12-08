import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import useI18n from 'i18n/useI18n';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from '@mui/material/Typography';
import useBusinessBookings from 'hooks/booking/useBusinessBookings';
import BusinessBookingsList from 'components/bookings/list/BusinessBookingsList';
import styles from 'pages/business/bookings/BusinessBookingsPage.module.scss';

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
