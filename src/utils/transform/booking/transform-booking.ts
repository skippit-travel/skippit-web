import Product from 'utils/vars/product';
import type BookingDef from 'utils/shapes/booking-def';
import type { BookingProductDef } from 'utils/shapes/booking-def';
import type { SkipperTeaserDef } from 'utils/shapes/product/skipper-def';
import type { YachtTeaserDef } from 'utils/shapes/product/yacht-shape';
import { transformUser } from 'utils/transform/transform-user';
import transformOffer from 'utils/transform/booking/transform-offer';
import { transformYachtTeaser } from 'utils/transform/transform-yacht';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import { transformSkipper } from 'utils/transform/product/transform-skipper';
import type * as Api from 'utils/shapes/api-types';

type ApiBookOverview<P> = Omit<Api.BookingOverviewResponse, 'product'> & { product: P };

function transformBookingProduct(product: BookingProductDef): BookingProductDef {
  if (product.type === Product.SKIPPER) return transformSkipper(product);
  return { ...transformYachtTeaser(product), type: Product.YACHT };
}

export function transformBooking(booking: BookingDef) {
  return {
    ...booking,
    product: transformBookingProduct(booking.product),
    offer: transformOffer(booking.offer),
    user: transformUser(booking.user, false),
  };
}

export function transformBookSkipperOverview(overview: ApiBookOverview<SkipperTeaserDef>) {
  return {
    requestParams: overview.requestParams,
    product: transformProfileTeaser(overview.product),
    offer: transformOffer(overview.offer),
    cancellation: overview.cancellation,
    isHighSeason: overview.isHighSeason,
    requireApproval: overview.requireApproval,
  };
}

export function transformBookYachtOverview(overview: ApiBookOverview<YachtTeaserDef>) {
  return {
    requestParams: overview.requestParams,
    product: transformYachtTeaser(overview.product),
    offer: transformOffer(overview.offer),
    cancellation: overview.cancellation,
    isHighSeason: overview.isHighSeason,
    requireApproval: overview.requireApproval,
    quote: overview.quote,
    skipperOffer: transformOffer(overview.skipperOffer),
  };
}
