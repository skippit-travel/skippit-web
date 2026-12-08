import useI18n from 'i18n/useI18n';
import Product from 'utils/vars/Product';
import Divider from 'components/general/Divider';
import { getYachtHref } from 'utils/url-helpers';
import { OfferDef } from 'utils/shapes/OfferShape';
import { YachtTeaserDef } from 'utils/shapes/product/YachtShape';
import Typography from 'components/general/typography/Typography';
import { SkipperTeaserDef } from 'utils/shapes/product/SkipperDef';
import YachtTeaser from 'components/public/product/yacht/YachtTeaser';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';
import OfferBreakdown from 'components/public/book/OfferBreakdown';
import styles from 'components/public/book/overview/OverviewOffer.module.scss';

type Props = {
  from: string;
  to: string;
  product: SkipperTeaserDef | YachtTeaserDef;
  productHref: string;
  offer: OfferDef;
};

const OverviewOffer = ({ from, to, product, productHref, offer }: Props) => {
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
      <OfferBreakdown from={from} to={to} offer={offer} />
    </div>
  );
};

export default OverviewOffer;
