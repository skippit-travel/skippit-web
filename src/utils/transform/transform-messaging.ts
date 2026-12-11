import { format, isToday } from 'utils/date';
import type UserDef from 'utils/shapes/commons/user-def';
import type MessageDef from 'utils/shapes/messaging/message-def';
import type ConversationDef from 'utils/shapes/messaging/conversation-def';
import MessageStatus from 'utils/vars/messaging/message-status';
import { transformUser } from 'utils/transform/transform-user';
import { transformBooking } from 'utils/transform/booking/transform-booking';

export type ApiConversation = Omit<ConversationDef, 'participant' | 'lastMessage' | 'isUnread'> & {
  participant1: UserDef;
  participant2: UserDef;
  lastMessage?: (MessageDef & { senderId?: number }) | null;
};

export function transformConversation(conversation: ApiConversation | null | undefined, meId?: number): ConversationDef | null {
  if (!conversation) return null;
  const { lastMessage } = conversation;
  return {
    id: conversation.id,
    booking: transformBooking(conversation.booking),
    updatedAt: conversation.updatedAt,
    participant: transformUser(meId !== conversation.participant1.id ? conversation.participant1 : conversation.participant2, false),
    lastMessage: lastMessage
      ? {
        ...transformMessage(lastMessage),
        timestamp: isToday(new Date(lastMessage.insertedAt))
          ? format(new Date(lastMessage.insertedAt), 'HH:mm')
          : format(new Date(lastMessage.insertedAt), 'dd/MM/yyyy'),
      }
      : undefined,
    isUnread: !!lastMessage?.senderId && lastMessage.senderId !== meId && lastMessage.status !== MessageStatus.READ,
  };
}

export function transformConversations(conversations: ApiConversation[] | null | undefined, meId?: number) {
  if (!conversations) return [];
  return conversations.flatMap(conversation => transformConversation(conversation, meId) ?? []);
}

export function transformMessage(message: MessageDef): MessageDef {
  return {
    ...message,
    sender: message.sender && transformUser(message.sender, false),
  };
}

export function transformMessages(messages: MessageDef[] | null | undefined) {
  if (!messages) return [];
  return messages.map(message => transformMessage(message));
}
