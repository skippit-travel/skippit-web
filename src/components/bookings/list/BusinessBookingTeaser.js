import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import routes from 'utils/vars/routes';
import Link from 'next/link';
import { useState } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import BookingStatus from 'utils/vars/bookings/BookingStatus';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import BookingTeaserColumn from 'components/bookings/list/BookingTeaserColumn';
import BookingTeaserStatus from 'components/bookings/list/BookingTeaserStatus';
import BookingTeaserContainer from 'components/bookings/list/BookingTeaserContainer';
import { getClassForBookingStatus, getClassForPaymentStatus } from 'utils/helpers/booking-helpers';
import styles from 'components/bookings/list/BusinessBookingTeaser.module.scss';

const BusinessBookingTeaser = ({ id, client, guests, amount, from, to, bookStatus, paymentStatus, onApprove, onReject }) => {
  const { t } = useI18n();
  const [anchorEl, setAnchorEl] = useState(null);
  const close = () => setAnchorEl(null);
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
          <div className={`${styles.statusContainer} ${styles.isMarginLeft}`}>
            <button
              type="button"
              onClick={event => setAnchorEl(event.currentTarget)}
              className={`${styles.statusTrigger} ${styles[getClassForBookingStatus(bookStatus)]}`}
            >
              {t(bookStatus)}
            </button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={close}
              onClick={close}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              disableScrollLock
            >
              <MenuItem onClick={onApprove}>{t('BusinessBookingTeaser.approve')}</MenuItem>
              <MenuItem onClick={onReject}>{t('BusinessBookingTeaser.reject')}</MenuItem>
            </Menu>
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
