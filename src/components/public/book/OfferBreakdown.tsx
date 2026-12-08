import useI18n from 'i18n/useI18n';
import Divider from 'components/general/Divider';
import { getDateRangeExclusive } from 'utils/date';
import { OfferDef } from 'utils/shapes/OfferShape';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import styles from 'components/public/book/OfferBreakdown.module.scss';

type Props = {
  from: string;
  to: string;
  offer: OfferDef;
};

const OfferBreakdown = ({ from, to, offer }: Props) => {
  const { t } = useI18n();
  return (
    <div className={styles.offer}>
      <div className={styles.offerItem}>
        <span>{t('OverviewOffer.days', { smart_count: getDateRangeExclusive(new Date(from), new Date(to)).length })}</span>
        <span>{formatCurrency(offer.amount)}</span>
      </div>
      <div className={styles.offerItem}>
        <span>{t('OverviewOffer.skippit.fees')}</span>
        <span>{formatCurrency(offer.commission)}</span>
      </div>
      <div className={styles.offerItem}>
        <span>{t('OverviewOffer.vat')}</span>
        <span>{formatCurrency(offer.vat)}</span>
      </div>
      <Divider />
      <div className={`${styles.offerItem} ${styles.offerTotal}`}>
        <span>{t('OverviewOffer.total')}</span>
        <span>{formatCurrency(offer.total)}</span>
      </div>
    </div>
  );
};

export default OfferBreakdown;
