import { useState, useEffect } from 'react';
import { withAuth } from 'auth';
import { useRouter } from 'next/router';
import useI18n from 'i18n/useI18n';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import useProfileListing from 'components/business/profile/useProfileListing';
import styled from 'styled-components';

const BookingsSC = styled.div`
  width: 100%;
`;

const Dashboard = () => {
  const { t } = useI18n();
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const { profile } = useProfileListing(router, false);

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
      <Typography variant="h5" component="h3" gutterBottom>{t('mydashboard.upcoming-bookings.title')}</Typography>
      <BookingsSC>
        {/* TODO: update this after booking funcionality */}
        {!bookings?.length
        && <p>You have no bookings yet, when guests book you the bookings will show up here.</p>}
      </BookingsSC>
    </LayoutDefault>
  );
};

export default withAuth(Dashboard);
