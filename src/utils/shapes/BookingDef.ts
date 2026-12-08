import UserDef from 'utils/shapes/commons/UserDef';
import { OfferDef } from 'utils/shapes/OfferShape';
import Product from 'utils/vars/Product';
import type { SkipperTeaserDef } from 'utils/shapes/product/SkipperDef';
import type { YachtTeaserDef } from 'utils/shapes/product/YachtShape';

export type BookingProductDef = (SkipperTeaserDef & { type: Product.SKIPPER }) | (YachtTeaserDef & { type: Product.YACHT });

type BookingDef = {
  id: number,
  user: UserDef,
  bookStatus?: string,
  paymentStatus?: string,
  insertedAt?: string,
  crew?: object,
  amount?: number,
  commission?: number,
  vat?: number,
  total?: number,
  from: string,
  to: string,
  guests?: number,
  offer: OfferDef,
  product: BookingProductDef,
  conversation?: { id: number },
  isHighSeason?: boolean,
  cancellation?: { fullRefundDate: string, partialRefundDate: string },
};

export default BookingDef;
