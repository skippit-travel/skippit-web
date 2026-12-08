import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import Divider from 'components/general/divider';
import { getYachtHref } from 'utils/url-helpers';
import { OfferDef } from 'utils/shapes/offer-shape';
import { YachtTeaserDef } from 'utils/shapes/product/yacht-shape';
import Typography from '@mui/material/Typography';
import { SkipperTeaserDef } from 'utils/shapes/product/skipper-def';
import YachtTeaser from 'components/public/product/yacht/yacht-teaser';
import BusinessProfileTeaser from 'components/public/product/crew/business-profile-teaser';
import OfferBreakdown from 'components/public/book/offer-breakdown';
import styles from 'components/public/book/overview/overview-offer.module.scss';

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
        <BusinessProfileTeaser account={product as SkipperTeaserDef} href={productHref} target="_blank" size="small" />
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
