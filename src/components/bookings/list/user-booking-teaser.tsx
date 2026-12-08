import useI18n from 'i18n/use-i18n';
import { format } from 'utils/date';
import routes from 'utils/vars/routes';
import Link from 'next/link';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import BookingTeaserColumn from 'components/bookings/list/booking-teaser-column';
import BookingTeaserStatus from 'components/bookings/list/booking-teaser-status';
import BookingTeaserContainer from 'components/bookings/list/booking-teaser-container';
import { getClassForBookingStatus, getClassForPaymentStatus } from 'utils/helpers/booking-helpers';

type Props = {
  id: number;
  productName: string;
  guests: number;
  amount: number;
  from: string;
  to: string;
  bookStatus: string;
  paymentStatus: string;
};

const UserBookingTeaser = ({ id, productName, guests, amount, from, to, bookStatus, paymentStatus }: Props) => {
  const { t } = useI18n();
  return (
    <BookingTeaserContainer>
      <BookingTeaserColumn area="id">
        <Link href={`${routes.TRIPS}/${id}`}>#{id}</Link>
      </BookingTeaserColumn>
      <BookingTeaserColumn area="productName">{productName}</BookingTeaserColumn>
      <BookingTeaserColumn area="guests">{t('BusinessBookingTeaser.guests', { smart_count: guests })}</BookingTeaserColumn>
      <BookingTeaserColumn area="amount">{formatCurrency(amount)}</BookingTeaserColumn>
      <BookingTeaserColumn area="dates">{`${format(new Date(from), 'dd MMMM')} - ${format(new Date(to), 'dd MMMM')}`}</BookingTeaserColumn>
      <BookingTeaserStatus status={getClassForBookingStatus(bookStatus)} isMarginLeft>
        {t(bookStatus)}
      </BookingTeaserStatus>
      <BookingTeaserStatus status={getClassForPaymentStatus(paymentStatus)}>{t(paymentStatus)}</BookingTeaserStatus>
    </BookingTeaserContainer>
  );
};


export default UserBookingTeaser;
