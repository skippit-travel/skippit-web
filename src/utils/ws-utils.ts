class WSTopic {
  static CONVERSATIONS_MESSAGES = (conversationId: number) => `/topic/conversations/${conversationId}/messages`;
  static CONVERSATIONS_MESSAGES_UPDATES = (conversationId: number) => `/topic/conversations/${conversationId}/messages/updates`;
}

class WSEndpoint {
  static CHAT = (conversationId: number) => `/app/chat/${conversationId}`;
}

export { WSTopic, WSEndpoint };
