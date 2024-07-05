import { withAuth } from 'auth';
import { Backend } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import BookingDetailsPage from 'components/bookings/details/BookingDetailsPage';

const ClientBookingDetailsPage = () => (
  <LayoutDefault>
    <BookingDetailsPage apiPath={Backend.BOOKINGS} />
  </LayoutDefault>
);

export default withAuth(ClientBookingDetailsPage);
