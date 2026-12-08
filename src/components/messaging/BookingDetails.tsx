import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import Divider from 'components/general/Divider';
import ScreenSize from 'utils/media-queries';
import BookingDef from 'utils/shapes/BookingDef';
import useWindowSize from 'hooks/general/useWindowSize';
import { format } from 'utils/date';
import Typography from 'components/general/typography/Typography';
import { SkipperTeaserDef } from 'utils/shapes/product/SkipperDef';
import BusinessBookingActions from 'components/messaging/BusinessBookingActions';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';
import OfferBreakdown from 'components/public/book/OfferBreakdown';
import styles from 'components/messaging/BookingDetails.module.css';

type Props = {
  product: SkipperTeaserDef;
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
