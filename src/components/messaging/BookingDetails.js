import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import ROUTES from 'utils/vars/routes';
import Divider from 'components/general/Divider';
import { ScreenSize } from 'utils/media-queries';
import BookingShape from 'utils/shapes/BookingShape';
import useWindowSize from 'hooks/general/useWindowSize';
import { format, getDateRangeExclusive } from 'utils/date';
import SkipperShape from 'utils/shapes/product/SkipperShape';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import Typography from 'components/general/typography/Typography';
import BusinessBookingActions from 'components/messaging/BusinessBookingActions';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';
import styles from 'components/messaging/BookingDetails.module.css';

const BookingDetails = ({ product, booking, bookingMeInfo, onApprove, onReject, onCancel }) => {
  const { t } = useI18n();
  const { screen } = useWindowSize();
  return (
    <div className={styles.container}>
      <Typography variant="h3" className={styles.title}>
        {t('BookingDetails.title')}
      </Typography>
      <BusinessProfileTeaser
        account={product}
        target="_blank"
        href={`${ROUTES.PROFILES}/${product.id}`}
        isSmall={screen?.width <= ScreenSize.desktopLarge.width}
      />
      <Divider className={styles.divider} />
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
      <Divider className={styles.divider} />
      <Typography variant="h3">{t('OverviewOffer.offer')}</Typography>
      <div className={styles.offer}>
        <div className={styles.offerItem}>
          <span>{t('OverviewOffer.days', { smart_count: getDateRangeExclusive(new Date(booking.from), new Date(booking.to)).length })}</span>
          <span>{formatCurrency(booking.offer.eurocents)}</span>
        </div>
        <div className={styles.offerItem}>
          <span>{t('OverviewOffer.skippit.fees')}</span>
          <span>{formatCurrency(booking.offer.commission)}</span>
        </div>
        <div className={styles.offerItem}>
          <span>{t('OverviewOffer.vat')}</span>
          <span>{formatCurrency(booking.offer.vat)}</span>
        </div>
        <Divider />
        <div className={`${styles.offerItem} ${styles.offerTotal}`}>
          <span>{t('OverviewOffer.total')}</span>
          <span>{formatCurrency(booking.offer.total)}</span>
        </div>
      </div>
      {
        bookingMeInfo.isBusiness && (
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
  bookingMeInfo: PropTypes.shape({
    isBusiness: PropTypes.bool.isRequired,
  }),
  onApprove: PropTypes.func,
  onReject: PropTypes.func,
  onCancel: PropTypes.func
};

export default BookingDetails;
