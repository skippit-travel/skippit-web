import useI18n from 'i18n/useI18n';
import Product from 'utils/vars/Product';
import Divider from 'components/general/Divider';
import { getYachtHref } from 'utils/url-helpers';
import { getDateRangeExclusive } from 'utils/date';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { YachtTeaserDef } from 'utils/shapes/product/YachtShape';
import Typography from 'components/general/typography/Typography';
import { SkipperTeaserDef } from 'utils/shapes/product/SkipperDef';
import YachtTeaser from 'components/public/product/yacht/YachtTeaser';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';
import styles from 'components/public/book/overview/OverviewOffer.module.scss';

type Props = {
  from: string;
  to: string;
  product: SkipperTeaserDef | YachtTeaserDef;
  productHref: string;
  amount: number;
  commission: number;
  vat: number;
  total: number;
};

const OverviewOffer = ({ from, to, product, productHref, amount, commission, vat, total }: Props) => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      {Product.SKIPPER === product.type && (
        <BusinessProfileTeaser account={product as SkipperTeaserDef} href={productHref} target="_blank" isSmall />
      )}
      {Product.YACHT === product.type && (
        <YachtTeaser yacht={product as YachtTeaserDef} href={getYachtHref(product.id, { from, to })} target="_blank" />
      )}
      <Divider className={styles.divider} />
      <Typography variant="h3" className={styles.title}>
        {t('OverviewOffer.offer')}
      </Typography>
      <div className={styles.offer}>
        <div className={styles.offerItem}>
          <span>{t('OverviewOffer.days', { smart_count: getDateRangeExclusive(new Date(from), new Date(to)).length })}</span>
          <span>{formatCurrency(amount)}</span>
        </div>
        <div className={styles.offerItem}>
          <span>{t('OverviewOffer.skippit.fees')}</span>
          <span>{formatCurrency(commission)}</span>
        </div>
        <div className={styles.offerItem}>
          <span>{t('OverviewOffer.vat')}</span>
          <span>{formatCurrency(vat)}</span>
        </div>
        <Divider />
        <div className={styles.offerTotal}>
          <span>{t('OverviewOffer.total')}</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
};

export default OverviewOffer;
