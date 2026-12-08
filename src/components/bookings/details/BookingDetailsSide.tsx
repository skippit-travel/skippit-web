import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import Product from 'utils/vars/Product';
import ScreenSize from 'utils/media-queries';
import Divider from 'components/general/Divider';
import { getYachtHref } from 'utils/url-helpers';
import useWindowSize from 'hooks/general/useWindowSize';
import BookingDef from 'utils/shapes/BookingDef';
import { format, getDateRangeExclusive } from 'utils/date';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { YachtTeaserDef } from 'utils/shapes/product/YachtShape';
import Typography from 'components/general/typography/Typography';
import { SkipperTeaserDef } from 'utils/shapes/product/SkipperDef';
import YachtTeaser from 'components/public/product/yacht/YachtTeaser';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';
import styles from 'components/bookings/details/BookingDetailsSide.module.css';

type Props = {
  product: SkipperTeaserDef | YachtTeaserDef;
  booking: BookingDef;
};

const BookingDetailsSide = ({ product, booking }: Props) => {
  const { t } = useI18n();
  const { screen } = useWindowSize();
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
          account={product as SkipperTeaserDef}
          target="_blank"
          href={`${ROUTES.PROFILES}/${product.id}`}
          isSmall={screen?.width <= ScreenSize.desktopLarge.width}
        />
      )}
      {Product.YACHT === product.type && <YachtTeaser yacht={product as YachtTeaserDef} href={getYachtHref(product.id)} target="_blank" />}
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
          <span>
            {t('OverviewOffer.days', { smart_count: getDateRangeExclusive(new Date(booking.from), new Date(booking.to)).length })}
          </span>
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

export default BookingDetailsSide;
