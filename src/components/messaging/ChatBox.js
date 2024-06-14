import { useIdToken } from 'auth';
import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { Fragment, useState } from 'react';
import Button from 'components/general/button';
import useChat from 'components/messaging/useChat';
import MessageMe from 'components/messaging/MessageMe';
import { SendRoundedIcon } from 'components/general/icons';
import MessageImage from 'components/messaging/MessageImage';
import MessageOther from 'components/messaging/MessageOther';
import Typography from 'components/general/typography/Typography';
import useFetchConversation from 'hooks/messaging/useFetchConversation';
import AutoGrowTextarea from 'components/general/inputs/AutoGrowTextarea';
import styles from 'components/messaging/ChatBox.module.css';

function getMessageSentinel(index, length, topMessageRef, bottomMessageRef) {
  if (index === 0) return topMessageRef;
  else if (index === length - 1) return bottomMessageRef;
  return undefined;
}

const ChatBox = ({ conversationId }) => {
  const { t } = useI18n();
  const { id: me } = useIdToken();
  const [message, setMessage] = useState('');
  const disableSend = !message.length || message.trim() === '';
  const conversation = useFetchConversation(conversationId);
  const { chatRef, topRef, bottomRef, messages, sendMessage } = useChat(conversationId);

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

  if (!conversation) return null;
  return (
    <div className={styles.chatBox}>
      <div className={styles.header}>
        <MessageImage name={conversation.participant.name} photo={conversation.participant.photo} />
        <Typography variant="h3">{conversation.participant.name}</Typography>
      </div>
      <div ref={chatRef} className={styles.messages}>
        {
          messages.map((message, index) => (
            <Fragment key={message.id ?? message.uuid}>
              {
                me === message.sender.id && (
                  <MessageMe
                    key={message.id ?? message.uuid}
                    message={message}
                    isLast={messages.length === index + 1}
                    sentinel={index === 0 ? topRef : undefined}
                  />
                )
              }
              {
                me !== message.sender.id && (
                  <MessageOther
                    key={message.id ?? message.uuid}
                    message={message}
                    sentinel={index === 0 ? topRef : undefined}
                  />
                )
              }
            </Fragment>
          ))
        }
        <div ref={bottomRef}></div>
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
  conversationId: PropTypes.number.isRequired,
};

export default ChatBox;
