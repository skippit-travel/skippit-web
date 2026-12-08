import BookingDef from 'utils/shapes/booking-def';
import UserDef from 'utils/shapes/commons/user-def';
import MessageDef from 'utils/shapes/messaging/message-def';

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
