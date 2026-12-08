import { OfferDef } from 'utils/shapes/offer-shape';

export default function transformOffer(offer: OfferDef): OfferDef;
export default function transformOffer(offer?: OfferDef | null): OfferDef | null;
export default function transformOffer(offer?: OfferDef | null): OfferDef | null {
  if (!offer) return null;
  return {
    amount: offer.amount / 100,
    commission: offer.commission / 100,
    vat: offer.vat / 100,
    total: offer.total / 100,
  };
}
