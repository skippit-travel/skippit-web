import type * as Api from 'utils/shapes/api-types';
import type UserDef from 'utils/shapes/commons/user-def';

type MessageDef = Partial<Pick<Api.MessageResponse, 'id' | 'uuid' | 'conversationId'>> &
  Pick<Api.MessageResponse, 'content' | 'insertedAt'> & {
    sender: UserDef;
    status: string;
    timestamp?: string;
  };

export default MessageDef;
