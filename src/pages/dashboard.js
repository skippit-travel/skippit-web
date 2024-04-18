import { useState, useEffect, useCallback } from 'react';
import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import BusinessBookingsList from 'components/business/booking/BusinessBookingsList';
import styled from 'styled-components';
import showConfirmationModal from "../components/layout/modal/showConfirmationModal";

const BookingsSC = styled.div`
  width: 100%;
`;

const BusinessDashboard = () => {
  const { t } = useI18n();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const response = ajaxService.get(Backend.BUSINESS_BOOKINGS);
      const { data: bookingData } = await response;
      setBookings(bookingData);
    };

    fetchBookings();
  }, []);

  const onApprove = useCallback(async id => {
    const res = await ajaxService.put(Backend.BUSINESS_BOOKINGS_APPROVE(id));
    setBookings(state => state.map((booking) => booking.id === id ? res.data : booking));
  }, []);

  const onReject = useCallback(async id => {
    const res = await ajaxService.put(Backend.BUSINESS_BOOKINGS_REJECT(id));
    setBookings(state => state.map((booking) => booking.id === id ? res.data : booking));
  }, []);

  return (
    <LayoutDefault>
      <Typography variant="h5" component="h3" gutterBottom>{t('BusinessDashboard.title')}</Typography>
      <BookingsSC>
        {
          !!bookings?.length && (
            <BusinessBookingsList
              data={bookings}
              onApprove={onApprove}
              onReject={onReject}
            />
          )
        }
        {
          !bookings?.length && (
            <p>You have no bookings yet, when guests book you the bookings will show up here.</p>
          )
        }
      </BookingsSC>
    </LayoutDefault>
  );
};

export default withAuth(BusinessDashboard);
