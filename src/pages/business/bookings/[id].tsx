import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import LayoutDefault from 'components/layout/layout-default';
import BookingDetailsPage from 'components/bookings/details/booking-details-page';

const BusinessBookingDetailsPage = () => (
  <LayoutDefault isBusinessView>
    <BookingDetailsPage path={paths.businessBooking} />
  </LayoutDefault>
);

export default withAuth(BusinessBookingDetailsPage, [Permission.BUSINESS]);
