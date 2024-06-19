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
    eurocents: booking.eurocents / 100,
    commission: booking.commission / 100,
    vat: booking.vat / 100,
    total: booking.total / 100,
    crew: transformSkipper(booking.crew),
  }
}
