import useI18n from 'i18n/use-i18n';
import { parseDateOnly } from 'utils/date';
import type { CancellationResponse } from 'utils/shapes/api-types';

type Props = { cancellation: CancellationResponse };

const CancellationPolicy = ({ cancellation }: Props) => {
  const { t, formatDate } = useI18n();
  const fullRefundDate = formatDate(parseDateOnly(cancellation.fullRefundDate), 'd MMMM');
  const partialRefundDate = formatDate(parseDateOnly(cancellation.partialRefundDate), 'd MMMM');
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px]">
      <li>{t('BookingDetailsContent.refund.full', { date: fullRefundDate })}</li>
      <li>{t('BookingDetailsContent.refund.partial', { percent: cancellation.partialRefundPercent, date: partialRefundDate })}</li>
      <li>{t('BookingDetailsContent.refund.no', { date: partialRefundDate })}</li>
    </ul>
  );
};

export default CancellationPolicy;
