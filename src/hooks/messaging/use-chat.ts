import SockJS from 'sockjs-client';
import { Client, type IMessage } from '@stomp/stompjs';
import { useSyncExternalStore } from 'react';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { getAccessToken, getAuthState, getSession } from 'auth/auth-store';
import { refreshConversations } from 'hooks/messaging/use-unread-count';
import { getPublicConfig } from 'utils/public-config';
import { WSTopic, WSEndpoint } from 'utils/ws-utils';
import MessageStatus from 'utils/vars/messaging/message-status';
import { transformMessage, transformMessages } from 'utils/transform/transform-messaging';
import type MessageDef from 'utils/shapes/messaging/message-def';
import type * as Api from 'utils/shapes/api-types';

type ChatState = { messages: MessageDef[]; hasMore: boolean; cursor?: string; hasNew: boolean; connection: 'connecting' | 'connected' | 'disconnected' };

const EMPTY_STATE: ChatState = { messages: [], hasMore: false, hasNew: false, connection: 'connecting' };

function createChat(conversationId: number) {
  let state = EMPTY_STATE;
  let following = true;
  let loading = false;
  let generation = 0;
  let client: Client | undefined;
  const listeners = new Set<() => void>();

  const setState = (update: Partial<ChatState>) => {
    state = { ...state, ...update };
    listeners.forEach(listener => listener());
  };

  function markRead() {
    if (document.hidden) return;
    api.put(paths.conversationRead(conversationId)).then(refreshConversations);
  }

  async function loadMessages(cursor?: string) {
    if (loading) return;
    loading = true;
    const started = generation;
    try {
      const res = await api.get<Api.SliceMessageResponse>(paths.conversationMessages(conversationId), { cursor });
      if (started !== generation) return;
      const page = transformMessages(res.data.content.reverse());
      const newestId = page.at(-1)?.id ?? 0;
      // Local messages without an id are dropped: the page holds their stored copy, or their echo adds them back
      const live = state.messages.filter(m => m.id !== undefined && m.id > newestId);
      setState({ messages: cursor ? [...page, ...state.messages] : [...page, ...live], hasMore: !res.data.last, cursor: page[0]?.insertedAt });
    } finally {
      if (started === generation) loading = false;
    }
  }

  function reloadMessages() {
    generation += 1;
    loading = false;
    loadMessages();
  }

  function onMessage(frame: IMessage) {
    const message = transformMessage(JSON.parse(frame.body));
    const isSame = (m: MessageDef) => (message.uuid !== undefined && m.uuid === message.uuid) || (message.id !== undefined && m.id === message.id);
    if (state.messages.some(isSame)) {
      setState({ messages: state.messages.map(m => (isSame(m) ? message : m)) });
      return;
    }
    markRead();
    setState({ messages: [...state.messages, message], hasNew: state.hasNew || !following });
  }

  function onMessageUpdate(frame: IMessage) {
    const message = transformMessage(JSON.parse(frame.body));
    setState({ messages: state.messages.map(m => (m.id === message.id ? message : m)) });
  }

  function connect() {
    const session = getSession();
    const stomp = new Client({
      webSocketFactory: () => new SockJS(`${getPublicConfig().chatUrl}/chat`),
      reconnectDelay: 5000,
      beforeConnect: async () => {
        // Backend unreachable: retry with the current token; the next attempt refreshes again
        const token = (await getAccessToken()) ?? getAuthState().jwt?.accessToken;
        if (!token || session !== getSession()) {
          await stomp.deactivate();
          return;
        }
        stomp.connectHeaders = { Authorization: `Bearer ${token}` };
      },
      onConnect: () => {
        stomp.subscribe(WSTopic.CONVERSATIONS_MESSAGES(conversationId), onMessage);
        stomp.subscribe(WSTopic.CONVERSATIONS_MESSAGES_UPDATES(conversationId), onMessageUpdate);
        if (state.connection === 'disconnected') {
          reloadMessages();
          markRead();
        }
        setState({ connection: 'connected' });
      },
      onWebSocketClose: () => {
        if (client === stomp) setState({ connection: 'disconnected' });
      },
    });
    client = stomp;
    stomp.activate();
  }

  function start() {
    following = true;
    state = EMPTY_STATE;
    reloadMessages();
    connect();
    markRead();
    document.addEventListener('visibilitychange', markRead);
  }

  function stop() {
    document.removeEventListener('visibilitychange', markRead);
    client?.deactivate();
    client = undefined;
  }

  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      if (listeners.size === 1) start();
      return () => {
        listeners.delete(listener);
        if (!listeners.size) stop();
      };
    },
    getSnapshot: () => state,
    getServerSnapshot: () => EMPTY_STATE,
    loadOlder: (cursor?: string) => loadMessages(cursor),
    send(content: string, senderId: number) {
      if (!client?.connected) return false;
      const message = { uuid: crypto.randomUUID(), content, status: MessageStatus.SENT, insertedAt: new Date().toISOString(), sender: { id: senderId } };
      client.publish({ destination: WSEndpoint.CHAT(conversationId), body: JSON.stringify(message) });
      setState({ messages: [...state.messages, message] });
      return true;
    },
    setFollowing(isFollowing: boolean) {
      following = isFollowing;
      if (isFollowing && state.hasNew) setState({ hasNew: false });
    },
  };
}

const chats = new Map<number, ReturnType<typeof createChat>>();

function getChat(conversationId: number) {
  const existing = chats.get(conversationId);
  if (existing) return existing;
  const chat = createChat(conversationId);
  chats.set(conversationId, chat);
  return chat;
}

export default function useChat(conversationId: number) {
  const chat = getChat(conversationId);
  const state = useSyncExternalStore(chat.subscribe, chat.getSnapshot, chat.getServerSnapshot);
  return { ...state, loadOlder: chat.loadOlder, send: chat.send, setFollowing: chat.setFollowing };
}
