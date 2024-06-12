import { v4 } from 'uuid';
import { useIdToken } from 'auth';
import SockJS from 'sockjs-client';
import { Stomp } from '@stomp/stompjs';
import { Backend, ajaxService } from 'actions';
import { WSTopic, WSEndpoint } from 'utils/ws-utils';
import { checkAndRefreshToken } from 'auth/auth-actions';
import MessageStatus from 'utils/vars/messaging/MessageStatus';
import { useRef, useState, useEffect, useCallback } from 'react';
import { transformMessages } from 'utils/transform/transform-messaging';

export default function useChatBox(conversationId) {
  const idToken = useIdToken();
  const [messages, setMessages] = useState([]);
  const stompClient = useRef(null);

  useEffect(() => {

    async function fetchMessages() {
      const res = await ajaxService.get(Backend.CONVERSATIONS_MESSAGES(conversationId));
      setMessages(transformMessages(res.data.content.reverse()));
    }

    async function markConversationRead() {
      await ajaxService.put(Backend.CONVERSATIONS_READ(conversationId));
    }

    function subscribeToMessages() {
      stompClient.current.subscribe(WSTopic.CONVERSATIONS_MESSAGES(conversationId), (message) => {
        const messageBody = JSON.parse(message.body);
        setMessages(state => {
          const messageExists = state.some(m => m.uuid === messageBody.uuid);
          if (messageExists) {
            // I'm the sender. Update the existing messages with the one coming from backend.
            return state.map(m => m.uuid === messageBody.uuid ? messageBody : m)
          }
          else {
            // I'm the receiver. Add the message to the list.
            markConversationRead();
            return [...state, messageBody];
          }
        });
      });
    }

    function subscribeToMessageUpdates() {
      stompClient.current.subscribe(WSTopic.CONVERSATIONS_MESSAGES_UPDATES(conversationId), (message) => {
        const messageBody = JSON.parse(message.body);
        setMessages(state => state.map(m => m.id === messageBody.id ? messageBody : m));
      });
    }

    async function connect() {
      const access_token = await checkAndRefreshToken();
      stompClient.current = Stomp.over(new SockJS('/chat'));
      stompClient.current.connect({'Authorization': `Bearer ${access_token}`}, (frame) => {
        subscribeToMessages();
        subscribeToMessageUpdates();
      });
    }

    if (conversationId) {
      connect();
      fetchMessages();
      markConversationRead();
    }

    return () => {
      stompClient.current?.disconnect?.();
    };
  }, [conversationId]);

  const sendMessage = useCallback(message => {
    const messageWithUUID = {
      uuid: v4(),
      content: message,
      status: MessageStatus.SENT,
      insertedAt: new Date().toISOString(),
      sender: { id: idToken.id}
    };
    setMessages(state => [...state, messageWithUUID]);
    stompClient.current.send(WSEndpoint.CHAT(conversationId), {}, JSON.stringify(messageWithUUID));
  }, [idToken, conversationId]);

  return [messages, sendMessage];
}