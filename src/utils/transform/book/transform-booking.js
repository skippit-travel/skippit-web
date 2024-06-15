import transformOffer from 'utils/transform/transform-offer';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import { transformSkipper } from 'utils/transform/product/transform-skipper';

export function transformBookSkipperOverview(overview) {
  return {
    crew: transformProfileTeaser(overview.crew),
    offer: transformOffer(overview.offer),
    requireApproval: overview.requireApproval,
  };
}

export function transformBooking(booking) {
  return {
    ...booking,
    crew: transformSkipper(booking.crew),
  }
}
