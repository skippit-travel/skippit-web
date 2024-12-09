import { v4 } from 'uuid';
import { useIdToken } from 'auth';
import SockJS from 'sockjs-client';
import { Stomp } from '@stomp/stompjs';
import { Backend, ajaxService } from 'actions';
import { WSTopic, WSEndpoint } from 'utils/ws-utils';
import { checkAndRefreshToken } from 'auth/auth-actions';
import MessageStatus from 'utils/vars/messaging/MessageStatus';
import { useRef, useState, useEffect, useCallback, useLayoutEffect } from 'react';
import { transformMessage, transformMessages } from 'utils/transform/transform-messaging';

function useChat(conversationId) {
  const idToken = useIdToken();
  const stompClient = useRef(null);
  const [messages, setMessages] = useState([]);
  const [pagination, setPagination] = useState({ hasMore: false, cursor: null });

  const chatRef = useRef(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const followingChatRef = useRef(true);
  const adjustScrollRef = useRef(false);
  const prevScrollPosition = useRef(null);
  const prevScrollHeight = useRef(null);
  const [updatingChatbox, setUpdatingChatbox] = useState(false);
  const [isScrollToBottom, setIsScrollToBottom] = useState(false);

  function setupPrevPosition() {
    prevScrollPosition.current = chatRef.current.scrollTop;
    prevScrollHeight.current = chatRef.current.scrollHeight;
  }

  const scrollToBottom = useCallback(() => {
    followingChatRef.current = true;
    adjustScrollRef.current = false;
    setIsScrollToBottom(false);
    chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, []);

  async function fetchMessages(conversationId, cursor = null) {
    const res = await ajaxService.get(Backend.CONVERSATIONS_MESSAGES(conversationId), { cursor });
    const newMessages = transformMessages(res.data.content.reverse());
    setMessages(state => [...newMessages, ...(!cursor ? [] : state)]);
    setPagination({
      hasMore: !res.data.last,
      cursor: newMessages[0]?.insertedAt
    });
  }

  const sendMessage = useCallback(message => {
    const messageWithUUID = {
      uuid: v4(),
      content: message,
      status: MessageStatus.SENT,
      insertedAt: new Date().toISOString(),
      sender: { id: idToken.id }
    };
    setMessages(state => [...state, messageWithUUID]);
    scrollToBottom();
    stompClient.current.send(WSEndpoint.CHAT(conversationId), {}, JSON.stringify(messageWithUUID));
  }, [idToken, conversationId, scrollToBottom]);

  //
  // Fetch initial messages for conversation id
  //
  useEffect(() => {
    if (conversationId) {
      fetchMessages(conversationId);
    }
  }, [conversationId]);

  //
  // Setup websocket connection
  //
  useEffect(() => {

    async function markConversationRead() {
      await ajaxService.put(Backend.CONVERSATIONS_READ(conversationId), null, { showLoading: false });
    }

    function subscribeToMessages() {
      stompClient.current.subscribe(WSTopic.CONVERSATIONS_MESSAGES(conversationId), (message) => {
        const messageBody = JSON.parse(message.body);
        setMessages(state => {
          const messageExists = state.some(m => m.uuid === messageBody.uuid);
          if (messageExists) {
            // I'm the sender. Update the existing messages with the one coming from backend.
            return state.map(m => m.uuid === messageBody.uuid ? transformMessage(messageBody) : m)
          }
          else {
            // I'm the receiver. Add the message to the list.
            markConversationRead();
            if (!followingChatRef.current) {
              // Only show scroll to bottom if we're not already following chat
              setIsScrollToBottom({ isNew: true });
            }
            return [...state, transformMessage(messageBody)];
          }
        });
      });
    }

    function subscribeToMessageUpdates() {
      stompClient.current.subscribe(WSTopic.CONVERSATIONS_MESSAGES_UPDATES(conversationId), (message) => {
        setupPrevPosition();
        const messageBody = JSON.parse(message.body);
        setMessages(state => state.map(m => m.id === messageBody.id ? transformMessage(messageBody) : m));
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
      markConversationRead();
    }

    return () => {
      stompClient.current?.disconnect?.();
    };
  }, [conversationId]);

  //
  // Handle scroll to bottom and scroll adjustment
  //
  useLayoutEffect(() => {

    if (chatRef.current && followingChatRef.current) {
      scrollToBottom();
    }

    if (chatRef.current && adjustScrollRef.current) {
      adjustScrollRef.current = false;
      chatRef.current.scrollTop = chatRef.current.scrollHeight - prevScrollHeight.current + prevScrollPosition.current;
    }

    setUpdatingChatbox(false);

    // Handle follow chat on window resize
    const resizeListener = () => followingChatRef.current && scrollToBottom();
    window.addEventListener('resize', resizeListener);
    return () => {
      window.removeEventListener('resize', resizeListener);
    }
  }, [messages.length, scrollToBottom]);

  //
  // Setup observers for infinite scroll and follow chat
  //
  useEffect(() => {
    let topObserver = null;
    let bottomObserver = null;
    const intersectionOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0,
    };

    if (topRef.current && !updatingChatbox) {
      const intersectionCallback = async ([entry]) => {
        if (!entry.isIntersecting) return;

        setupPrevPosition();
        setUpdatingChatbox(true);
        followingChatRef.current = false;
        adjustScrollRef.current = true;
        pagination.hasMore && (await fetchMessages(conversationId, pagination.cursor));
      };
      topObserver = new IntersectionObserver(intersectionCallback, intersectionOptions);
      topObserver.observe(topRef.current);
    }

    if (bottomRef.current) {
      const intersectionCallback = ([entry]) => {
        // If we're already following and already intersecting, do not update isScrollToBottom
        if (followingChatRef.current !== entry.isIntersecting) {
          setIsScrollToBottom(!entry.isIntersecting);
        }

        followingChatRef.current = entry.isIntersecting;
      }
      bottomObserver = new IntersectionObserver(intersectionCallback, intersectionOptions);
      bottomObserver.observe(bottomRef.current);
    }

    return () => {
      topObserver?.disconnect();
      bottomObserver?.disconnect();
    }
  }, [updatingChatbox, conversationId, pagination.hasMore, pagination.cursor]);

  return {
    chatRef,
    topRef,
    bottomRef,
    messages,
    sendMessage,
    isScrollToBottom,
    scrollToBottom
  };
}

export default useChat;
