import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import { useCallback } from 'react';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import useBusinessBookings from 'components/business/booking/useBusinessBookings';
import BusinessBookingsList from 'components/business/booking/BusinessBookingsList';
import styled from 'styled-components';

const BookingsSC = styled.div`
  width: 100%;
`;

const BusinessDashboard = () => {
  const { t } = useI18n();
  const { bookings, pagination, filter, onFilterChange, updateBookings, loadMore } = useBusinessBookings();

  const onApprove = useCallback(async id => {
    const res = await ajaxService.put(Backend.BOOKINGS_APPROVE(id));
    // updateBookings(state => state.map((booking) => booking.id === id ? res.data : booking));
    updateBookings(state => state.filter(booking => booking.id !== id));
  }, []);

  const onReject = useCallback(async id => {
    const res = await ajaxService.put(Backend.BOOKINGS_REJECT(id));
    // updateBookings(state => state.map((booking) => booking.id === id ? res.data : booking));
    updateBookings(state => state.filter(booking => booking.id !== id));
  }, []);

  return (
    <LayoutDefault isBusinessView>
      <Typography variant="h5" component="h3" gutterBottom>{t('BusinessDashboard.title')}</Typography>
      <BookingsSC>
        <BusinessBookingsList
          data={bookings}
          pagination={pagination}
          filter={filter}
          onFilterChange={onFilterChange}
          loadMore={loadMore}
          onApprove={onApprove}
          onReject={onReject}
        />
      </BookingsSC>
    </LayoutDefault>
  );
};

export default withAuth(BusinessDashboard);
