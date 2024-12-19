import UserDef from 'utils/shapes/commons/UserDef';
import { OfferDef } from 'utils/shapes/OfferShape';
import ConversationDef from 'utils/shapes/messaging/ConversationDef';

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
  conversation: ConversationDef,
};

export default BookingDef;
