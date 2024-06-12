import { useIdToken } from 'auth';
import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Button from 'components/general/button';
import { useRef, useState, useEffect } from 'react';
import MessageMe from 'components/messaging/MessageMe';
import UserShape from 'utils/shapes/commons/UserShape';
import { SendRoundedIcon } from 'components/general/icons';
import MessageImage from 'components/messaging/MessageImage';
import MessageOther from 'components/messaging/MessageOther';
import MessageShape from 'utils/shapes/messaging/MessageShape';
import Typography from 'components/general/typography/Typography';
import AutoGrowTextarea from 'components/general/inputs/AutoGrowTextarea';
import styles from 'components/messaging/ChatBox.module.css';

const ChatBox = ({ participant, messages, sendMessage }) => {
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
        <MessageImage name={participant.name} photo={participant.photo} />
        <Typography variant="h3">{participant.name}</Typography>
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
          <AutoGrowTextarea
            value={message}
            autoComplete="off"
            onKeyDown={handleKeyPress}
            onChange={(e) => setMessage(e.target.value)}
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

ChatBox.propTypes = {
  participant: UserShape.isRequired,
  messages: PropTypes.arrayOf(MessageShape).isRequired,
  sendMessage: PropTypes.func.isRequired,
};

export default ChatBox;
