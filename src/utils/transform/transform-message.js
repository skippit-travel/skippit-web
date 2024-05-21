import { transformUser } from 'utils/transform/transform-user';

export function transformMessage(message) {
  if (!message) return null;
  return {
    ...message,
    sender: transformUser(message.sender),
  };
}

export function transformMessages(messages) {
  if (!messages) return [];
  return messages.map(message => transformMessage(message));
}