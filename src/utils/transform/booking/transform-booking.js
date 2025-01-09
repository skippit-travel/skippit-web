import Product from 'utils/vars/Product';
import { transformUser } from 'utils/transform/transform-user';
import transformOffer from 'utils/transform/booking/transform-offer';
import { transformYachtTeaser } from 'utils/transform/transform-yacht';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import { transformSkipper } from 'utils/transform/product/transform-skipper';

export function transformBooking(booking) {
  let product = {};
  if (Product.SKIPPER === booking.product.type) product = transformSkipper(booking.product);
  else if (Product.YACHT === booking.product.type) product = transformYachtTeaser(booking.product);
  return {
    ...booking,
    product,
    offer: transformOffer(booking.offer),
    user: transformUser(booking.user, false),
  };
}

export function transformBookSkipperOverview(overview) {
  return {
    requestParams: overview.requestParams,
    product: transformProfileTeaser(overview.product),
    offer: transformOffer(overview.offer),
    cancellation: overview.cancellation,
    isHighSeason: overview.isHighSeason,
    requireApproval: overview.requireApproval,
  };
}

export function transformBookYachtOverview(overview) {
  return {
    requestParams: overview.requestParams,
    product: transformYachtTeaser(overview.product),
    offer: transformOffer(overview.offer),
    cancellation: overview.cancellation,
    isHighSeason: overview.isHighSeason,
    requireApproval: overview.requireApproval,
  };
}
