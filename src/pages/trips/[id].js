import { withAuth } from 'auth';
import { paths } from 'actions/paths';
import LayoutDefault from 'components/layout/LayoutDefault';
import BookingDetailsPage from 'components/bookings/details/BookingDetailsPage';

const ClientBookingDetailsPage = () => (
  <LayoutDefault>
    <BookingDetailsPage path={paths.booking} />
  </LayoutDefault>
);

export default withAuth(ClientBookingDetailsPage);
