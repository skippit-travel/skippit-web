import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import ROUTES from 'utils/vars/routes';
import Product from 'utils/vars/Product';
import Divider from 'components/general/Divider';
import { ScreenSize } from 'utils/media-queries';
import { getYachtHref } from 'utils/url-helpers';
import BookingShape from 'utils/shapes/BookingShape';
import { format, getDateRangeExclusive } from 'utils/date';
import SkipperShape from 'utils/shapes/product/SkipperShape';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import Typography from 'components/general/typography/Typography';
import YachtTeaser from 'components/public/product/yacht/YachtTeaser';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';
import styles from 'components/bookings/details/BookingDetailsSide.module.css';

const BookingDetailsSide = ({ product, booking }) => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      <Typography variant="h3" className={styles.title}>
        {t('BookingDetailsSide.booking', { bookingId: booking.id })}
      </Typography>
      {booking.bookStatus && (
        <span className={`${styles.status} ${booking.bookStatus.toLowerCase()}`}>{t(`BookingDetailsSide.${booking.bookStatus}`)}</span>
      )}
      {Product.SKIPPER === product.type && (
        <BusinessProfileTeaser
          account={product}
          target="_blank"
          href={`${ROUTES.PROFILES}/${product.id}`}
          isSmall={screen?.width <= ScreenSize.desktopLarge.width}
        />
      )}
      {Product.YACHT === product.type && <YachtTeaser yacht={product} href={getYachtHref(product.id)} target="_blank" />}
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
          <span>{formatCurrency(booking.offer.amount)}</span>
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
    </div>
  );
};

BookingDetailsSide.propTypes = {
  product: SkipperShape,
  booking: BookingShape,
  bookingMeInfo: PropTypes.shape({
    isBusiness: PropTypes.bool.isRequired,
  }),
};

export default BookingDetailsSide;
