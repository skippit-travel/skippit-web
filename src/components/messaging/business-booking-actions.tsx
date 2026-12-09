import useI18n from 'i18n/use-i18n';
import BookingStatus from 'utils/vars/bookings/booking-status';

type Props = {
  status?: string;
  onApprove: () => void;
  onReject: () => void;
  onCancel: () => void;
};

const buttonClass = 'h-11 flex-1 cursor-pointer rounded-control font-sans text-[15px] font-semibold';
const dangerClass = `${buttonClass} border border-danger/40 bg-white text-danger hover:bg-danger-tint`;

const BusinessBookingActions = ({ status, onApprove, onReject, onCancel }: Props) => {
  const { t } = useI18n();
  if (BookingStatus.APPROVAL_PENDING === status) {
    return (
      <div className="flex gap-3">
        <button type="button" onClick={onApprove} className={`${buttonClass} border-0 bg-primary text-white hover:bg-primary-hover`}>
          {t('BusinessBookingActions.approve')}
        </button>
        <button type="button" onClick={onReject} className={dangerClass}>{t('BusinessBookingActions.reject')}</button>
      </div>
    );
  }
  if (BookingStatus.APPROVED === status) {
    return (
      <div className="flex">
        <button type="button" onClick={onCancel} className={dangerClass}>{t('BusinessBookingActions.cancel')}</button>
      </div>
    );
  }
  return null;
};

export default BusinessBookingActions;
