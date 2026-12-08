import {Permission, withAuth} from 'auth';
import { paths } from 'actions/paths';
import LayoutDefault from 'components/layout/LayoutDefault';
import BookingDetailsPage from 'components/bookings/details/BookingDetailsPage';

const BusinessBookingDetailsPage = () => (
  <LayoutDefault isBusinessView>
    <BookingDetailsPage path={paths.businessBooking} />
  </LayoutDefault>
);

export default withAuth(BusinessBookingDetailsPage, [Permission.BUSINESS]);
