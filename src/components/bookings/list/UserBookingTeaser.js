import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import routes from 'utils/vars/routes';
import Link from 'components/general/link/Link';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import BookingTeaserColumn from 'components/bookings/list/BookingTeaserColumn';
import BookingTeaserStatus from 'components/bookings/list/BookingTeaserStatus';
import BookingTeaserContainer from 'components/bookings/list/BookingTeaserContainer';
import { getClassForBookingStatus, getClassForPaymentStatus } from 'utils/helpers/booking-helpers';

const UserBookingTeaser = ({ id, productName, guests, amount, from, to, bookStatus, paymentStatus }) => {
  const { t } = useI18n();
  return (
    <BookingTeaserContainer>
      <BookingTeaserColumn area="id">
        <Link href={`${routes.TRIPS}/${id}`}>#{id}</Link>
      </BookingTeaserColumn>
      <BookingTeaserColumn area="productName">{productName}</BookingTeaserColumn>
      <BookingTeaserColumn area="guests">{t('BusinessBookingTeaser.guests', { smart_count: guests ?? 0 })}</BookingTeaserColumn>
      <BookingTeaserColumn area="amount">{formatCurrency(amount)}</BookingTeaserColumn>
      <BookingTeaserColumn area="dates">{`${format(new Date(from), 'dd MMMM')} - ${format(new Date(to), 'dd MMMM')}`}</BookingTeaserColumn>
      <BookingTeaserStatus status={getClassForBookingStatus(bookStatus)} isMarginLeft>
        {t(bookStatus)}
      </BookingTeaserStatus>
      <BookingTeaserStatus status={getClassForPaymentStatus(paymentStatus)}>{t(paymentStatus)}</BookingTeaserStatus>
    </BookingTeaserContainer>
  );
};

UserBookingTeaser.propTypes = {
  id: PropTypes.number.isRequired,
  productName: PropTypes.string.isRequired,
  guests: PropTypes.number.isRequired,
  amount: PropTypes.number.isRequired,
  from: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired,
  bookStatus: PropTypes.string.isRequired,
  paymentStatus: PropTypes.string.isRequired,
};

export default UserBookingTeaser;
