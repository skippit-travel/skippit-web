import PropTypes from 'prop-types';
import ChatBox from 'components/messaging/ChatBox';
import MessageShape from 'utils/shapes/messaging/MessageShape';
import BookingDetails from 'components/messaging/BookingDetails';
import ConversationShape from 'utils/shapes/messaging/ConversationShape';
import ConversationsHistory from 'components/messaging/ConversationsHistory';
import styles from 'components/messaging/MessagesPage.module.scss';

const MessagesPage = ({ conversation, conversations, messages, sendMessage, isBusiness = false }) => (
  <div className={styles.container}>
    <section className={styles.historySection}>
      <ConversationsHistory
        conversations={conversations}
        selected={conversation?.id}
        isBusiness={isBusiness}
      />
    </section>
    <section className={styles.chatSection}>
      {
        conversation && (
          <ChatBox
            participant={conversation.participant}
            messages={messages}
            isBusiness={isBusiness}
            sendMessage={sendMessage}
          />
        )
      }
    </section>
    <section className={styles.detailsSection}>
      <BookingDetails />
    </section>
  </div>
);

MessagesPage.propTypes = {
  conversation: ConversationShape,
  conversations: PropTypes.arrayOf(ConversationShape).isRequired,
  messages: PropTypes.arrayOf(MessageShape).isRequired,
  sendMessage: PropTypes.func.isRequired,
  isBusiness: PropTypes.bool,
};

export default MessagesPage;