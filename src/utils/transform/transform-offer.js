export default function transformOffer(offer) {
  return {
    eurocents: offer.eurocents / 100,
  };
}
