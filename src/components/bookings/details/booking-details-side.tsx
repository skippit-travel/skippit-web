import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Product from 'utils/vars/product';
import Divider from 'components/general/divider';
import { getYachtHref } from 'utils/url-helpers';
import BookingDef, { type BookingProductDef } from 'utils/shapes/booking-def';
import { format } from 'utils/date';
import Typography from '@mui/material/Typography';
import YachtTeaser from 'components/public/product/yacht/yacht-teaser';
import BusinessProfileTeaser from 'components/public/product/crew/business-profile-teaser';
import OfferBreakdown from 'components/public/book/offer-breakdown';
import styles from 'components/bookings/details/booking-details-side.module.scss';

type Props = {
  product: BookingProductDef;
  booking: BookingDef;
};

const BookingDetailsSide = ({ product, booking }: Props) => {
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
          size="smallBelowDesktopXLarge"
        />
      )}
      {Product.YACHT === product.type && <YachtTeaser yacht={product} href={getYachtHref(product.id)} target="_blank" />}
      <Divider className={styles.divider} />
      <div className={styles.detailItem}>
        <span className={styles.detailItemLabel}>{t('BookingDetails.checkIn')}</span>
        <span className={styles.detailItemValue}>{format(new Date(booking.from), 'dd MMMM')}</span>
      </div>
      <div className={styles.detailItem}>
        <span className={styles.detailItemLabel}>{t('BookingDetails.checkOut')}</span>
        <span className={styles.detailItemValue}>{format(new Date(booking.to), 'dd MMMM')}</span>
      </div>
      <div className={styles.detailItem}>
        <span className={styles.detailItemLabel}>{t('BookingDetails.guests')}</span>
        <span className={styles.detailItemValue}>{booking.guests}</span>
      </div>
      <Divider className={styles.divider} />
      <Typography variant="h3">{t('OverviewOffer.offer')}</Typography>
      <OfferBreakdown from={booking.from} to={booking.to} offer={booking.offer} />
    </div>
  );
};

export default BookingDetailsSide;
