import useI18n from 'i18n/use-i18n';
import { format } from 'utils/date';
import routes from 'utils/vars/routes';
import Link from 'next/link';
import { useState } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import BookingStatus from 'utils/vars/bookings/booking-status';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import BookingTeaserColumn from 'components/bookings/list/booking-teaser-column';
import BookingTeaserStatus from 'components/bookings/list/booking-teaser-status';
import BookingTeaserContainer from 'components/bookings/list/booking-teaser-container';
import { getClassForBookingStatus, getClassForPaymentStatus } from 'utils/helpers/booking-helpers';
import styles from 'components/bookings/list/business-booking-teaser.module.scss';

type Props = {
  id: number;
  client: string;
  guests: number;
  amount: number;
  from: string;
  to: string;
  bookStatus: string;
  paymentStatus: string;
  onApprove: () => void;
  onReject: () => void;
};

const BusinessBookingTeaser = ({ id, client, guests, amount, from, to, bookStatus, paymentStatus, onApprove, onReject }: Props) => {
  const { t } = useI18n();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const close = () => setAnchorEl(null);
  return (
    <BookingTeaserContainer>
      <BookingTeaserColumn area="id"><Link href={`${routes.BUSINESS_BOOKINGS}/${id}`}>#{id}</Link></BookingTeaserColumn>
      <BookingTeaserColumn area='client'>{client}</BookingTeaserColumn>
      <BookingTeaserColumn area='guests'>{t('BusinessBookingTeaser.guests', { smart_count: guests })}</BookingTeaserColumn>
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


export default BusinessBookingTeaser;
