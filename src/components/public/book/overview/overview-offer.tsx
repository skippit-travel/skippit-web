import useI18n from 'i18n/use-i18n';
import { OfferDef } from 'utils/shapes/offer-shape';
import { YachtTeaserDef } from 'utils/shapes/product/yacht-shape';
import { SkipperTeaserDef } from 'utils/shapes/product/skipper-def';
import type * as Api from 'utils/shapes/api-types';
import OfferBreakdown from 'components/public/book/offer-breakdown';
import ProductSummary from 'components/public/product/product-summary';

type Props = {
  from: string;
  to: string;
  product: SkipperTeaserDef | YachtTeaserDef;
  productHref: string;
  offer: OfferDef;
  breakdown?: Api.PriceBreakdown;
};

const OverviewOffer = ({ from, to, product, productHref, offer, breakdown }: Props) => {
  const { t } = useI18n();
  return (
    <div className="rounded-panel bg-white p-6 font-sans text-body shadow-raised">
      <ProductSummary product={product} href={productHref} />
      <h2 className="m-0 mt-6 mb-3 border-t border-line pt-6 font-display text-lg font-semibold tracking-tight text-ink">{t('OverviewOffer.offer')}</h2>
      <OfferBreakdown from={from} to={to} offer={offer} breakdown={breakdown} />
    </div>
  );
};

export default OverviewOffer;
