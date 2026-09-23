import { v4 } from 'uuid';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import AuthUtils from 'auth/AuthUtils';
import { Backend, ajaxService } from 'actions';
import { getAccessToken } from 'auth/auth-actions';
import { useAuthenticated, useIdToken } from 'auth';
import { getPublicConfig } from 'utils/public-config';
import { WSTopic, WSEndpoint } from 'utils/ws-utils';
import MessageStatus from 'utils/vars/messaging/MessageStatus';
import { useRef, useState, useEffect, useCallback, useLayoutEffect } from 'react';
import { transformMessage, transformMessages } from 'utils/transform/transform-messaging';

type ReturnProps = {
  chatRef: any,
  topRef: any,
  bottomRef: any,
  messages: any,
  sendMessage: any,
  isScrollToBottom: any,
  scrollToBottom: Function,
}

function useChat(conversationId: number): ReturnProps {
  const idToken = useIdToken();
  const { initialized, accessToken } = useAuthenticated();
  const loggedIn = Boolean(accessToken);
  const stompClient = useRef<Client | null>(null);
  const [messages, setMessages] = useState<any>([]);
  const [pagination, setPagination] = useState({ hasMore: false, cursor: null });

  const chatRef = useRef<any>(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const followingChatRef = useRef(true);
  const adjustScrollRef = useRef(false);
  const prevScrollPosition = useRef<any>(null);
  const prevScrollHeight = useRef<any>(null);
  const [updatingChatbox, setUpdatingChatbox] = useState<boolean>(false);
  const [isScrollToBottom, setIsScrollToBottom] = useState<boolean | { isNew: boolean }>(false);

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

  async function fetchMessages(conversationId: number, cursor: number | null = null) {
    const res = await ajaxService.get(Backend.CONVERSATIONS_MESSAGES(conversationId), { cursor });
    const newMessages = transformMessages(res.data.content.reverse());
    setMessages((state: any) => [...newMessages, ...(!cursor ? [] : state)]);
    setPagination({
      hasMore: !res.data.last,
      cursor: newMessages[0]?.insertedAt
    });
  }

  const sendMessage = useCallback((message: string) => {
    const messageWithUUID: any = {
      uuid: v4(),
      content: message,
      status: MessageStatus.SENT,
      insertedAt: new Date().toISOString(),
      sender: { id: idToken.id }
    };
    setMessages((state: any) => [...state, messageWithUUID]);
    scrollToBottom();
    stompClient.current?.publish({ destination: WSEndpoint.CHAT(conversationId), body: JSON.stringify(messageWithUUID) });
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
  // Starts once the initial login restoration has settled and only while logged in. Every
  // (re)connection uses a new SockJS object and a freshly checked bearer token, and restores
  // the subscriptions. Logout (in any tab), a conversation change or unmount disposes the client.
  //
  useEffect(() => {
    if (!conversationId || !initialized || !loggedIn) return;

    async function markConversationRead() {
      await ajaxService.put(Backend.CONVERSATIONS_READ(conversationId), null, { showLoading: false });
    }

    function subscribeToMessages(client: Client) {
      client.subscribe(WSTopic.CONVERSATIONS_MESSAGES(conversationId), (message: any) => {
        const messageBody = JSON.parse(message.body);
        setMessages((state: any) => {
          const messageExists = state.some((m: any) => m.uuid === messageBody.uuid);
          if (messageExists) {
            // I'm the sender. Update the existing messages with the one coming from backend.
            return state.map((m: any) => m.uuid === messageBody.uuid ? transformMessage(messageBody) : m)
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

    function subscribeToMessageUpdates(client: Client) {
      client.subscribe(WSTopic.CONVERSATIONS_MESSAGES_UPDATES(conversationId), (message: any) => {
        setupPrevPosition();
        const messageBody = JSON.parse(message.body);
        setMessages((state: any) => state.map((m: any) => m.id === messageBody.id ? transformMessage(messageBody) : m));
      });
    }

    const session = AuthUtils.session;
    const client = new Client({
      webSocketFactory: () => new SockJS(`${getPublicConfig().chatUrl}/chat`),
      reconnectDelay: 5000,
      beforeConnect: async () => {
        // Backend unreachable: retry with the current token; the next attempt refreshes again
        const token = (await getAccessToken()) ?? AuthUtils.service?.accessToken;
        if (!token || session !== AuthUtils.session) {
          await client.deactivate();
          return;
        }
        client.connectHeaders = { Authorization: `Bearer ${token}` };
      },
      onConnect: () => {
        subscribeToMessages(client);
        subscribeToMessageUpdates(client);
      },
    });
    stompClient.current = client;
    client.activate();
    markConversationRead();

    return () => {
      client.deactivate();
      if (stompClient.current === client) stompClient.current = null;
    };
  }, [conversationId, initialized, loggedIn]);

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
      const intersectionCallback = async ([entry]: IntersectionObserverEntry[]) => {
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
      const intersectionCallback = ([entry]: IntersectionObserverEntry[]) => {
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
