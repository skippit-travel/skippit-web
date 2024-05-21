class WSTopic {
  static CONVERSATIONS_MESSAGES = conversationId => `/topic/conversations/${conversationId}/messages`;
  static CONVERSATIONS_MESSAGES_UPDATES = conversationId => `/topic/conversations/${conversationId}/messages/updates`;
}

class WSEndpoint {
  static CHAT = conversationId => `/app/chat/${conversationId}`;
}

export { WSTopic, WSEndpoint }