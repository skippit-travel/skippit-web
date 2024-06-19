import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import ROUTES from 'utils/vars/routes';
import Divider from 'components/general/Divider';
import { Permission, useAuthenticated } from 'auth';
import BookingShape from 'utils/shapes/BookingShape';
import {format, getDateRangeExclusive} from 'utils/date';
import SkipperShape from 'utils/shapes/product/SkipperShape';
import {formatCurrency} from 'utils/helpers/locale-helpers';
import Typography from 'components/general/typography/Typography';
import BusinessBookingActions from 'components/messaging/BusinessBookingActions';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';
import styles from 'components/messaging/BookingDetails.module.css';

const BookingDetails = ({ product, booking, onApprove, onReject, onCancel }) => {
  const { t } = useI18n();
  const { authorities } = useAuthenticated();
  return (
    <div className={styles.container}>
      <Typography variant="h3" className={styles.title}>
        {t('BookingDetails.title')}
      </Typography>
      <BusinessProfileTeaser
        account={product}
        target="_blank"
        href={`${ROUTES.PROFILES}/${product.id}`}
      />
      <Divider className={styles.divider}/>
      <div className={styles.detailItem}>
        <span className={styles.detailItemLabel}>{t('BookingDetails.checkIn')}</span>
        <span className={styles.detailItemValue}>{`${format(new Date(booking.from), 'dd MMMM')} 15:30`}</span>
      </div>
      <div className={styles.detailItem}>
        <span className={styles.detailItemLabel}>{t('BookingDetails.checkOut')}</span>
        <span className={styles.detailItemValue}>{`${format(new Date(booking.to), 'dd MMMM')} 17:30`}</span>
      </div>
      <div className={styles.detailItem}>
        <span className={styles.detailItemLabel}>{t('BookingDetails.guests')}</span>
        <span className={styles.detailItemValue}>{booking.guests}</span>
      </div>
      <Divider className={styles.divider}/>
      <Typography variant="h3">{t('OverviewOffer.offer')}</Typography>
      <div className={styles.offer}>
        <div className={styles.offerItem}>
          <span>{t('OverviewOffer.days', { smart_count: getDateRangeExclusive(new Date(booking.from), new Date(booking.to)).length })}</span>
          <span>{formatCurrency(booking.eurocents)}</span>
        </div>
        <div className={styles.offerItem}>
          <span>{t('OverviewOffer.skippit.fees')}</span>
          <span>{formatCurrency(booking.commission)}</span>
        </div>
        <div className={styles.offerItem}>
          <span>{t('OverviewOffer.vat')}</span>
          <span>{formatCurrency(booking.vat)}</span>
        </div>
        <Divider />
        <div className={`${styles.offerItem} ${styles.offerTotal}`}>
          <span>{t('OverviewOffer.total')}</span>
          <span>{formatCurrency(booking.total)}</span>
        </div>
      </div>
      {
        authorities.includes(Permission.BUSINESS) && (
          <BusinessBookingActions
            status={booking.bookStatus}
            onApprove={onApprove}
            onReject={onReject}
            onCancel={onCancel}
            className={styles.businessBookingActions}
          />
        )
      }
    </div>
  );
};

BookingDetails.propTypes = {
  product: SkipperShape,
  booking: BookingShape,
  onApprove: PropTypes.func,
  onReject: PropTypes.func,
  onCancel: PropTypes.func
};

export default BookingDetails;
