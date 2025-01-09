import { OfferDef } from 'utils/shapes/OfferShape';

export default function transformOffer(offer: any): OfferDef | null {
  if (!offer) return null;
  return {
    amount: offer.amount / 100,
    commission: offer.commission / 100,
    vat: offer.vat / 100,
    total: offer.total / 100,
  };
}
