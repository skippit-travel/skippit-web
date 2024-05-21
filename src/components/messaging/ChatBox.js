import { useIdToken } from 'auth';
import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Button from 'components/general/button';
import { useRef, useState, useEffect } from 'react';
import MessageMe from 'components/messaging/MessageMe';
import { SendRoundedIcon } from 'components/general/icons';
import MessageOther from 'components/messaging/MessageOther';
import MessageShape from 'utils/shapes/messaging/MessageShape';
import ConversationShape from 'utils/shapes/messaging/ConversationShape';
import styles from 'components/messaging/ChatBox.module.scss';

const ChatBox = ({ conversation, messages, isBusiness, sendMessage }) => {
  const { t } = useI18n();
  const { id: me } = useIdToken();
  const messagesEndRef = useRef(null);
  const [message, setMessage] = useState('');
  const disableSend = !message.length || message.trim() === '';

  function _sendMessage() {
    sendMessage(message);
    setMessage('');
  }

  function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      !disableSend && _sendMessage();
    }
  }

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className={styles.chatBox}>
      <div className={styles.header}>
        <h3>{isBusiness ? conversation.participant1.name : conversation.participant2.name}</h3>
      </div>
      <div ref={messagesEndRef} className={styles.messages}>
        {
          messages.map((message, index) => (
            me !== message.sender.id
              ? <MessageOther key={message.id ?? message.uuid} message={message} />
              : <MessageMe key={message.id ?? message.uuid} message={message} isLast={messages.length === index + 1} />
          ))
        }
      </div>
      <div className={styles.inputField}>
        <form onSubmit={_sendMessage} className={styles.form}>
          <textarea
            value={message}
            autoComplete="off"
            onChange={(e) => setMessage(e.target.value)}
            className={styles.input}
            onKeyDown={handleKeyPress}
            placeholder={t('ChatBox.input.placeholder')}
          />
          <Button type="submit" className={styles.sendButton} disabled={disableSend}>
            <SendRoundedIcon/>
          </Button>
        </form>
      </div>
    </div>
  );
}

ChatBox.propTypes = {
  conversation: ConversationShape.isRequired,
  messages: PropTypes.arrayOf(MessageShape).isRequired,
  isBusiness: PropTypes.bool,
  sendMessage: PropTypes.func.isRequired,
};

export default ChatBox;