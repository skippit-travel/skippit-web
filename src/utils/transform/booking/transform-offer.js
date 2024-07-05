export default function transformOffer(offer) {
  if (!offer) return null;
  return {
    amount: offer.amount / 100,
    commission: offer.commission / 100,
    vat: offer.vat / 100,
    total: offer.total / 100,
  };
}
