import { format, isToday } from 'utils/date';
import { transformUser } from 'utils/transform/transform-user';
import { transformBooking } from 'utils/transform/booking/transform-booking';

export function transformConversation(conversation, meId) {
  if (!conversation) return null;
  const transformed = {
    id: conversation.id,
    booking: transformBooking(conversation.booking),
    updatedAt: conversation.updatedAt,
    // participant1: transformUser(conversation.participant1),
    // participant2: transformUser(conversation.participant2),
    participant: transformUser(meId !== conversation.participant1.id ? conversation.participant1 : conversation.participant2, false),
  };

  if (conversation.lastMessage) {
    transformed.lastMessage = {
      ...transformMessage(conversation.lastMessage),
      timestamp: isToday(new Date(conversation.lastMessage.insertedAt))
        ? format(new Date(conversation.lastMessage.insertedAt), 'HH:mm')
        : format(new Date(conversation.lastMessage.insertedAt), 'dd/MM/yyyy'),
    };
  }

  return transformed;
}

export function transformConversations(conversations, meId) {
  if (!conversations) return [];
  return conversations.map(conversation => transformConversation(conversation, meId));
}

export function transformMessage(message) {
  if (!message) return null;
  return {
    ...message,
    sender: message.sender && transformUser(message.sender, false),
  };
}

export function transformMessages(messages) {
  if (!messages) return [];
  return messages.map(message => transformMessage(message));
}
