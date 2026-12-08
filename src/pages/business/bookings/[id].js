import {Permission, withAuth} from 'auth';
import { paths } from 'actions/api';
import LayoutDefault from 'components/layout/LayoutDefault';
import BookingDetailsPage from 'components/bookings/details/BookingDetailsPage';

const BusinessBookingDetailsPage = () => (
  <LayoutDefault isBusinessView>
    <BookingDetailsPage path={paths.businessBooking} />
  </LayoutDefault>
);

export default withAuth(BusinessBookingDetailsPage, [Permission.BUSINESS]);
