import useI18n from 'i18n/use-i18n';
import { format } from 'utils/date';
import { formatCurrency } from 'utils/helpers/locale-helpers';

type Props = { refundAmount?: number; refundedAt?: string };

const RefundStatus = ({ refundAmount, refundedAt }: Props) => {
  const { t } = useI18n();
  if (refundAmount === undefined) return null;
  const amount = formatCurrency(refundAmount / 100);
  const text = () => {
    if (refundAmount === 0) return t('RefundStatus.none');
    if (!refundedAt) return t('RefundStatus.pending', { amount });
    return t('RefundStatus.done', { amount, date: format(new Date(refundedAt), 'd MMM yyyy') });
  };
  return <span className="text-sm text-muted">{text()}</span>;
};

export default RefundStatus;
