import {Permission, withAuth} from 'auth';
import { Backend } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import BookingDetailsPage from 'components/bookings/details/BookingDetailsPage';

const BusinessBookingDetailsPage = () => (
  <LayoutDefault isBusinessView>
    <BookingDetailsPage apiPath={Backend.BUSINESS_BOOKINGS} />
  </LayoutDefault>
);

export default withAuth(BusinessBookingDetailsPage, [Permission.BUSINESS]);
