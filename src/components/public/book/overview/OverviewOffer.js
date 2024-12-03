import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Product from 'utils/vars/Product';
import Divider from 'components/general/Divider';
import { getYachtHref } from 'utils/url-helpers';
import { getDateRangeExclusive } from 'utils/date';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { ProfileTeaserShape } from 'utils/shapes/ProfileShapes';
import Typography from 'components/general/typography/Typography';
import { YachtTeaserShape } from 'utils/shapes/product/YachtShape';
import YachtTeaser from 'components/public/product/yacht/YachtTeaser';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';
import styles from 'components/public/book/overview/OverviewOffer.module.scss';

const OverviewOffer = ({ from, to, product, productHref, amount, commission, vat, total }) => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      {Product.SKIPPER === product.type && <BusinessProfileTeaser account={product} href={productHref} target="_blank" isSmall />}
      {Product.YACHT === product.type && <YachtTeaser yacht={product} href={getYachtHref(product.id, from, to)} target="_blank" />}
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

OverviewOffer.propTypes = {
  from: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired,
  product: PropTypes.oneOfType([ProfileTeaserShape, YachtTeaserShape]).isRequired,
  productHref: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
  commission: PropTypes.number.isRequired,
  vat: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
};

export default OverviewOffer;
