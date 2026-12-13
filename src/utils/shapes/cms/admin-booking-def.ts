import type * as Api from 'utils/shapes/api-types';

type Always = 'id' | 'customerName' | 'productName' | 'from' | 'to' | 'bookStatus' | 'paymentStatus' | 'cardAuthorized' | 'booksWithSupplier';

type AdminBookingDef = Api.AdminBookingResponse & Required<Pick<Api.AdminBookingResponse, Always>>;

export default AdminBookingDef;
