import type * as Api from 'utils/shapes/api-types';
import type UserDef from 'utils/shapes/commons/user-def';

export type BookingProductDef = Api.ProductTeaserResponse;

type BookingDef = Omit<Api.BookingDetailsResponse, 'user' | 'product'> & { user: UserDef; product: BookingProductDef };

export default BookingDef;
