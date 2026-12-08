import BookingDef from 'utils/shapes/BookingDef';
import UserDef from 'utils/shapes/commons/UserDef';
import MessageDef from 'utils/shapes/messaging/MessageDef';

type ConversationDef = {
  id: number,
  participant: UserDef,
  participant1?: UserDef,
  participant2?: UserDef,
  lastMessage?: MessageDef,
  booking: BookingDef,
  updatedAt?: string,
};

export default ConversationDef;
