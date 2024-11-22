import { transformUser } from 'utils/transform/transform-user';
import transformOffer from 'utils/transform/booking/transform-offer';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import { transformSkipper } from 'utils/transform/product/transform-skipper';
import { transformYachtTeaser } from '../transform-yacht';

export function transformBooking(booking) {
  return {
    ...booking,
    offer: transformOffer(booking.offer),
    crew: transformSkipper(booking.crew),
    user: transformUser(booking.user, false),
  };
}

export function transformBookSkipperOverview(overview) {
  return {
    product: transformProfileTeaser(overview.product),
    offer: transformOffer(overview.offer),
    cancellation: overview.cancellation,
    isHighSeason: overview.isHighSeason,
    requireApproval: overview.requireApproval,
  };
}

export function transformBookYachtOverview(overview) {
  return {
    product: transformYachtTeaser(overview.product),
    offer: transformOffer(overview.offer),
    cancellation: overview.cancellation,
    isHighSeason: overview.isHighSeason,
    requireApproval: overview.requireApproval,
  };
}
