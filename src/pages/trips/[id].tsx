import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import LayoutDefault from 'components/layout/layout-default';
import BookingDetailsPage from 'components/bookings/details/booking-details-page';

const ClientBookingDetailsPage = () => (
  <LayoutDefault>
    <BookingDetailsPage path={paths.booking} />
  </LayoutDefault>
);

export default withAuth(ClientBookingDetailsPage);
