import PropTypes from 'prop-types';
import ChatBox from 'components/messaging/ChatBox';
import BookingDetails from 'components/messaging/BookingDetails';
import ConversationShape from 'utils/shapes/messaging/ConversationShape';
import ConversationsHistory from 'components/messaging/ConversationsHistory';
import styles from 'components/messaging/MessagesPage.module.scss';

const MessagesPage = ({ conversationId, conversations, loadConversations }) => (
  <div className={styles.container}>
    <section className={styles.historySection}>
      <ConversationsHistory
        selected={conversationId}
        conversations={conversations}
        loadConversations={loadConversations}
      />
    </section>
    <section className={styles.chatSection}>
      { conversationId && <ChatBox conversationId={conversationId} /> }
    </section>
    <section className={styles.detailsSection}>
      <BookingDetails />
    </section>
  </div>
);

MessagesPage.propTypes = {
  conversationId: PropTypes.number,
  conversations: PropTypes.arrayOf(ConversationShape).isRequired,
  loadConversations: PropTypes.func.isRequired,
};

export default MessagesPage;