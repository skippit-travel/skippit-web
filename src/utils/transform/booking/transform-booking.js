import transformOffer from 'utils/transform/booking/transform-offer';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import { transformSkipper } from 'utils/transform/product/transform-skipper';
import {transformUser} from "../transform-user";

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
    offer: transformOffer(booking.offer),
    crew: transformSkipper(booking.crew),
    user: transformUser(booking.user),
  }
}
