import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import routes from 'utils/vars/routes';
import Link from 'components/general/link/Link';
import useOpenState from 'hooks/general/useOpenState';
import { MenuItemButton } from 'components/general/menu';
import BookingStatus from 'utils/vars/bookings/BookingStatus';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import DropDownMenu from 'components/general/menu/DropDownMenu';
import BookingTeaserColumn from 'components/bookings/list/BookingTeaserColumn';
import BookingTeaserStatus from 'components/bookings/list/BookingTeaserStatus';
import BookingTeaserContainer from 'components/bookings/list/BookingTeaserContainer';
import { getClassForBookingStatus, getClassForPaymentStatus } from 'utils/helpers/booking-helpers';
import styles from 'components/bookings/list/BusinessBookingTeaser.module.css';

const BusinessBookingTeaser = ({ id, client, guests, amount, from, to, bookStatus, paymentStatus, onApprove, onReject }) => {
  const { t } = useI18n();
  const { elementRef, isOpen, setOpen } = useOpenState(false);
  return (
    <BookingTeaserContainer>
      <BookingTeaserColumn area="id"><Link href={`${routes.BUSINESS_BOOKINGS}/${id}`}>#{id}</Link></BookingTeaserColumn>
      <BookingTeaserColumn area='client'>{client}</BookingTeaserColumn>
      <BookingTeaserColumn area='guests'>{t('BusinessBookingTeaser.guests', { smart_count: guests ?? 0 })}</BookingTeaserColumn>
      <BookingTeaserColumn area='amount'>{formatCurrency(amount)}</BookingTeaserColumn>
      <BookingTeaserColumn area='dates'>{`${format(new Date(from), 'dd MMMM')} - ${format(new Date(to), 'dd MMMM')}`}</BookingTeaserColumn>
      {
        BookingStatus.APPROVAL_PENDING !== bookStatus && (
          <BookingTeaserStatus status={getClassForBookingStatus(bookStatus)} isMarginLeft>{t(bookStatus)}</BookingTeaserStatus>
        )
      }
      {
        BookingStatus.APPROVAL_PENDING === bookStatus && (
          <div ref={elementRef} className={`${styles.statusContainer} ${styles.isMarginLeft}`}>
            <button
              type="button"
              onClick={() => setOpen(state => !state)}
              className={`${styles.statusTrigger} ${styles[getClassForBookingStatus(bookStatus)]}`}
            >
              {t(bookStatus)}
            </button>
            <DropDownMenu isOpen={isOpen} className={styles.statusMenu}>
              <MenuItemButton onClick={onApprove} className={styles.statusMenuItem}>{t('BusinessBookingTeaser.approve')}</MenuItemButton>
              <MenuItemButton onClick={onReject} className={styles.statusMenuItem}>{t('BusinessBookingTeaser.reject')}</MenuItemButton>
            </DropDownMenu>
          </div>
        )
      }
      <BookingTeaserStatus status={getClassForPaymentStatus(paymentStatus)}>{t(paymentStatus)}</BookingTeaserStatus>
    </BookingTeaserContainer>
  );
};

BusinessBookingTeaser.propTypes = {
  id: PropTypes.number.isRequired,
  client: PropTypes.string.isRequired,
  guests: PropTypes.number.isRequired,
  amount: PropTypes.number.isRequired,
  from: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired,
  bookStatus: PropTypes.string.isRequired,
  paymentStatus: PropTypes.string.isRequired,
  onApprove: PropTypes.func.isRequired,
  onReject: PropTypes.func.isRequired,
};

export default BusinessBookingTeaser;
