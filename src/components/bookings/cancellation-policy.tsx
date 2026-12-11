import useI18n from 'i18n/use-i18n';
import { format, parseDateOnly } from 'utils/date';
import type { CancellationResponse } from 'utils/shapes/api-types';

type Props = { cancellation: CancellationResponse };

const CancellationPolicy = ({ cancellation }: Props) => {
  const { t } = useI18n();
  const fullRefundDate = format(parseDateOnly(cancellation.fullRefundDate), 'd MMMM');
  const partialRefundDate = format(parseDateOnly(cancellation.partialRefundDate), 'd MMMM');
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px]">
      <li>{t('BookingDetailsContent.refund.full', { date: fullRefundDate })}</li>
      <li>{t('BookingDetailsContent.refund.partial', { percent: cancellation.partialRefundPercent, date: partialRefundDate })}</li>
      <li>{t('BookingDetailsContent.refund.no', { date: partialRefundDate })}</li>
    </ul>
  );
};

export default CancellationPolicy;
