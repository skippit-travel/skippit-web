import { useIdToken } from 'auth/auth-store';
import useI18n from 'i18n/use-i18n';
import Button from '@mui/material/Button';
import useChat from 'hooks/messaging/use-chat';
import useOnScreen from 'hooks/general/use-on-screen';
import UserDef from 'utils/shapes/commons/user-def';
import MessageMe from 'components/messaging/message-me';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import MessageImage from 'components/messaging/message-image';
import MessageOther from 'components/messaging/message-other';
import ScrollToBottom from 'components/messaging/scroll-to-bottom';
import Typography from '@mui/material/Typography';
import AutoGrowTextarea from 'components/general/inputs/auto-grow-textarea';
import { useRef, useState, KeyboardEvent, ChangeEvent, FormEvent, UIEvent } from 'react';
import styles from 'components/messaging/chat-box.module.scss';

type Props = {
  participant: UserDef,
  conversationId: number,
};

const BOTTOM_THRESHOLD = 16;

const ChatBox = ({ conversationId, participant }: Props) => {
  const { t } = useI18n();
  const { id: me } = useIdToken();
  const [message, setMessage] = useState('');
  const disableSend = !message.length || message.trim() === '';
  const { messages, hasMore, cursor, hasNew, loadOlder, send, setFollowing } = useChat(conversationId);
  const chatRef = useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = useState(true);
  const topRef = useOnScreen(hasMore ? () => loadOlder(cursor) : undefined);

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const isAtBottom = event.currentTarget.scrollTop > -BOTTOM_THRESHOLD;
    setAtBottom(isAtBottom);
    setFollowing(isAtBottom);
  }

  function scrollToBottom() {
    chatRef.current?.scrollTo({ top: 0 });
  }

  function _sendMessage() {
    if (me === undefined) return;
    send(message, me);
    setMessage('');
    scrollToBottom();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!disableSend) _sendMessage();
  }

  function handleKeyPress(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      !disableSend && _sendMessage();
    }
  }

  if (!conversationId) return null;
  return (
    <div className={styles.chatBox}>
      <div className={styles.header}>
        <MessageImage name={participant.name} photo={participant.photo} />
        <Typography variant="h3">{participant.name}</Typography>
      </div>
      <div ref={chatRef} onScroll={handleScroll} className={styles.messages}>
        <div className={styles.messageList}>
          <div ref={topRef} />
          {messages.map((message, index) =>
            me === message.sender.id ? (
              <MessageMe key={message.id ?? message.uuid} message={message} isLast={messages.length === index + 1} />
            ) : (
              <MessageOther key={message.id ?? message.uuid} message={message} />
            )
          )}
        </div>
      </div>
      <ScrollToBottom show={!atBottom} isNew={hasNew} scrollToBottom={scrollToBottom} />
      <div className={styles.inputField}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <AutoGrowTextarea
            value={message}
            autoComplete="off"
            onKeyDown={handleKeyPress}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setMessage(e.target.value)}
            placeholder={t('ChatBox.input.placeholder')}
            className={styles.input}
          />
          <Button type="submit" className={styles.sendButton} disabled={disableSend}>
            <SendRoundedIcon/>
          </Button>
        </form>
      </div>
    </div>
  );
}

export default ChatBox;
