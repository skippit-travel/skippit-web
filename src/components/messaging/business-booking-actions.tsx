import useI18n from 'i18n/use-i18n';
import type BookingDef from 'utils/shapes/booking-def';
import { allows } from 'utils/helpers/booking-helpers';

type Props = {
  booking: BookingDef;
  onApprove: () => void;
  onReject: () => void;
  onCancel: () => void;
};

const buttonClass = 'h-11 flex-1 cursor-pointer rounded-control font-sans text-[15px] font-semibold';
const dangerClass = `${buttonClass} border border-danger/40 bg-white text-danger hover:bg-danger-tint`;

const BusinessBookingActions = ({ booking, onApprove, onReject, onCancel }: Props) => {
  const { t } = useI18n();
  if (!allows(booking, 'APPROVE') && !allows(booking, 'REJECT') && !allows(booking, 'CANCEL')) return null;
  return (
    <div className="flex gap-3">
      {allows(booking, 'APPROVE') && (
        <button type="button" onClick={onApprove} className={`${buttonClass} border-0 bg-primary text-white hover:bg-primary-hover`}>
          {t('BusinessBookingActions.approve')}
        </button>
      )}
      {allows(booking, 'REJECT') && <button type="button" onClick={onReject} className={dangerClass}>{t('BusinessBookingActions.reject')}</button>}
      {allows(booking, 'CANCEL') && !allows(booking, 'REJECT') && (
        <button type="button" onClick={onCancel} className={dangerClass}>{t('BusinessBookingActions.cancel')}</button>
      )}
    </div>
  );
};

export default BusinessBookingActions;
