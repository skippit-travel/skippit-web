import Product from 'utils/vars/Product';
import type BookingDef from 'utils/shapes/BookingDef';
import type { BookingProductDef } from 'utils/shapes/BookingDef';
import type { OfferDef } from 'utils/shapes/OfferShape';
import type { SkipperTeaserDef } from 'utils/shapes/product/SkipperDef';
import type { YachtTeaserDef } from 'utils/shapes/product/YachtShape';
import { transformUser } from 'utils/transform/transform-user';
import transformOffer from 'utils/transform/booking/transform-offer';
import { transformYachtTeaser } from 'utils/transform/transform-yacht';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import { transformSkipper } from 'utils/transform/product/transform-skipper';

type ApiBookOverview<P> = {
  requestParams: { from?: string; to?: string; guests?: number; departure?: { name: string } };
  product: P;
  offer: OfferDef | null;
  cancellation: { fullRefundDate: string; partialRefundDate: string } | null;
  isHighSeason: boolean;
  requireApproval: boolean;
};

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
  };
}
