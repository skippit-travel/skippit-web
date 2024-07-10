import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import Button from 'components/general/button';
import Link from 'components/general/link/Link';
import Divider from 'components/general/Divider';
import ImageShape from 'utils/shapes/general/ImageShape';
import { PictureAsPdfIcon } from 'components/general/icons';
import UserImageOrInitial from 'components/general/UserImageOrInitial';
import styles from 'components/bookings/details/BookingDetailsContent.module.css';

const BookingDetailsContent = ({ user, conversationId, bookingDate, isHighSeason, cancellation }) => {
  const { t } = useI18n();
  const fullRefundDate = cancellation ? format(new Date(cancellation.fullRefundDate), 'MMMM dd') : null;
  const partialRefundDate = cancellation ? format(new Date(cancellation.partialRefundDate), 'MMMM dd') : null;
  const messageHref = `${user.isClient ? ROUTES.BUSINESS_MESSAGES : ROUTES.MESSAGES}/${conversationId}`;
  return (
    <div className={styles.container}>
      <div className={styles.user}>
        <UserImageOrInitial
          name={user.name}
          photo={user.photo}
          size="large"
        />
        <div className={styles.userDetails}>
          <span className={styles.name}>{user.name}</span>
          <span className={styles.type}>{t(`BookingDetailsContent.${user.isClient ? 'client' : 'skipper'}`)}</span>
        </div>
        {
          conversationId && (
            <div className={styles.actions}>
              <Button href={messageHref} variant="outlined" className={styles.message}>Message</Button>
            </div>
          )
        }
      </div>

      <Divider className={styles.divider}/>

      <Link href="javascript:void(0);" className={styles.invoice}>
        <PictureAsPdfIcon/>
        <span>{t('BookingDetailsContent.invoice')}</span>
      </Link>

      <Divider className={styles.divider}/>

      <div className={styles.detailItem}>
        <span className={styles.detailItemLabel}>{t('BookingDetailsContent.booking.date')}</span>
        <span className={styles.detailItemValue}>{`${format(new Date(bookingDate), 'dd MMMM yyyy')}`}</span>
      </div>
      <div className={styles.detailItem}>
        <span className={styles.detailItemLabel}>{t('BookingDetailsContent.total.paid')}</span>
        <span className={styles.detailItemValue}>Yes</span>
      </div>
      <div className={styles.detailItem}>
        <span className={styles.detailItemLabel}>{t('BookingDetailsContent.payment.date')}</span>
        <span className={styles.detailItemValue}>{`${format(new Date(bookingDate), 'dd MMMM yyyy HH:mm')}`}</span>
      </div>

      {
        !!cancellation && (
          <>
            <Divider className={styles.divider}/>

            <div className={styles.detailItem}>
              <span className={styles.detailItemLabel}>{t('BookingDetailsContent.cancellation')}</span>
              <span className={styles.detailItemValue}>{t(`BookingDetailsContent.season.${isHighSeason ? 'high' : 'low'}`)}</span>
            </div>
            <div className={styles.cancellationItem}>{t('BookingDetailsContent.refund.full', {date: fullRefundDate})}</div>
            <div className={styles.cancellationItem}>{t('BookingDetailsContent.refund.partial', {dateAfter: fullRefundDate, dateBefore: partialRefundDate})}</div>
            <div className={styles.cancellationItem}>{t('BookingDetailsContent.refund.no', {date: partialRefundDate})}</div>
          </>
        )
      }
    </div>
  );
};

BookingDetailsContent.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    photo: ImageShape,
    isClient: PropTypes.bool,
  }),
  conversationId: PropTypes.number,
  bookingDate: PropTypes.string,
  isHighSeason: PropTypes.bool,
  cancellation: PropTypes.shape({
    fullRefundDate: PropTypes.string,
    partialRefundDate: PropTypes.string,
  })
};

export default BookingDetailsContent;
