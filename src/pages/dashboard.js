import { useState, useEffect } from 'react';
import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import BusinessBookingsList from 'components/business/booking/BusinessBookingsList';
import styled from 'styled-components';

const BookingsSC = styled.div`
  width: 100%;
`;

const BusinessDashboard = () => {
  const { t } = useI18n();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const response = ajaxService.get(Backend.BOOKINGS);
      const { data: bookingData } = await response;
      setBookings(bookingData);
    };

    fetchBookings();
  }, []);

  return (
    <LayoutDefault>
      <Typography variant="h5" component="h3" gutterBottom>{t('BusinessDashboard.title')}</Typography>
      <BookingsSC>
        <BusinessBookingsList data={bookings} />
        {/* TODO: update this after booking funcionality */}
        {!bookings?.length
        && <p>You have no bookings yet, when guests book you the bookings will show up here.</p>}
      </BookingsSC>
    </LayoutDefault>
  );
};

export default withAuth(BusinessDashboard);
