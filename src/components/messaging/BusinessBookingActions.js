import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Button from 'components/general/button';
import BookingStatus from 'utils/vars/bookings/BookingStatus';
import styles from 'components/messaging/BusinessBookingActions.module.scss';

const BusinessBookingActions = ({ status, onApprove, onReject, onCancel, className }) => {
  const { t } = useI18n();
  return (
    <div className={`${styles.container} ${className}`}>
      {status && BookingStatus.APPROVAL_PENDING !== status && (
        <span className={`${styles.status} ${status.toLowerCase()}`}>{t(`BusinessBookingActions.${status}`)}</span>
      )}
      {BookingStatus.APPROVAL_PENDING === status && (
        <>
          <Button onClick={onApprove} color="success" variant="contained" className={styles.action}>{t('BusinessBookingActions.approve')}</Button>
          <Button onClick={onReject} color="error" variant="outlined" className={styles.action}>{t('BusinessBookingActions.reject')}</Button>
        </>
      )}
      {BookingStatus.APPROVED === status && (
        <Button onClick={onCancel} color="error" variant="outlined" className={styles.action}>{t('BusinessBookingActions.cancel')}</Button>
      )}
    </div>
  );
};

BusinessBookingActions.propTypes = {
  status: PropTypes.string,
  onApprove: PropTypes.func,
  onReject: PropTypes.func,
  onCancel: PropTypes.func,
  className: PropTypes.string,
};

export default BusinessBookingActions;
