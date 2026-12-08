import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Divider from 'components/general/divider';
import BookingDef, { type BookingProductDef } from 'utils/shapes/booking-def';
import Product from 'utils/vars/product';
import { format } from 'utils/date';
import Typography from '@mui/material/Typography';
import BusinessBookingActions from 'components/messaging/business-booking-actions';
import BusinessProfileTeaser from 'components/public/product/crew/business-profile-teaser';
import OfferBreakdown from 'components/public/book/offer-breakdown';
import styles from 'components/messaging/booking-details.module.scss';

type Props = {
  product: BookingProductDef;
  booking: BookingDef;
  bookingMeInfo: {
    isBusiness: boolean;
  };
  onApprove: () => void;
  onReject: () => void;
  onCancel: () => void;
};

const BookingDetails = ({ product, booking, bookingMeInfo, onApprove, onReject, onCancel }: Props) => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      <Typography variant="h3" className={styles.title}>
        {t('BookingDetails.title')}
      </Typography>
      {Product.SKIPPER === product.type && (
        <BusinessProfileTeaser
          account={product}
          target="_blank"
          href={`${ROUTES.PROFILES}/${product.id}`}
          size="smallBelowDesktopXLarge"
        />
      )}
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
      {bookingMeInfo.isBusiness && (
        <BusinessBookingActions
          status={booking.bookStatus}
          onApprove={onApprove}
          onReject={onReject}
          onCancel={onCancel}
          className={styles.businessBookingActions}
        />
      )}
    </div>
  );
};

export default BookingDetails;
