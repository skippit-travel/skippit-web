import useI18n from 'i18n/use-i18n';
import Button from '@mui/material/Button';
import BookingStatus from 'utils/vars/bookings/booking-status';
import styles from 'components/messaging/business-booking-actions.module.scss';

type Props = {
  status?: string;
  onApprove?: () => void;
  onReject?: () => void;
  onCancel?: () => void;
  className?: string;
};

const BusinessBookingActions = ({ status, onApprove, onReject, onCancel, className }: Props) => {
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


export default BusinessBookingActions;
