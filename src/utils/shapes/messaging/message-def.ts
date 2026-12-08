import UserDef from 'utils/shapes/commons/user-def';

type MessageDef = {
  id?: number,
  uuid?: string,
  content: string,
  conversationId?: number,
  sender: UserDef,
  status: string,
  timestamp?: string,
  insertedAt: string
};

export default MessageDef;
