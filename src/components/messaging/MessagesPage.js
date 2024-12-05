import PropTypes from 'prop-types';
import ChatBox from 'components/messaging/ChatBox';
import useBookingMeInfo from 'hooks/me/useBookingMeInfo';
import BookingDetails from 'components/messaging/BookingDetails';
import useFetchConversation from 'hooks/messaging/useFetchConversation';
import useFetchConversations from 'hooks/messaging/useFetchConversations';
import ConversationsHistory from 'components/messaging/ConversationsHistory';
import useBusinessBookingActions from 'hooks/messaging/useBusinessBookingActions';
import styles from 'components/messaging/MessagesPage.module.scss';

const MessagesPage = ({ conversationId }) => {
  const { conversation, booking, updateBooking } = useFetchConversation(conversationId);
  const bookingMeInfo = useBookingMeInfo(booking?.id);
  const [onApprove, onReject, onCancel] = useBusinessBookingActions(booking?.id, updateBooking);
  const [conversations, loadConversations] = useFetchConversations(conversationId);
  return (
    <div className={styles.container}>
      <section className={styles.historySection}>
        <ConversationsHistory
          selected={conversationId}
          conversations={conversations}
          loadConversations={loadConversations}
        />
      </section>
      <section className={styles.chatSection}>
        { conversation && (
          <ChatBox
            conversationId={conversation.id}
            participant={conversation.participant}
          />
        )}
      </section>
      <section className={styles.detailsSection}>
        {
          conversation && (
            <BookingDetails
              product={booking.product}
              booking={booking}
              bookingMeInfo={bookingMeInfo}
              onApprove={onApprove}
              onReject={onReject}
              onCancel={onCancel}
            />
          )
        }
      </section>
    </div>
  );
}

MessagesPage.propTypes = {
  conversationId: PropTypes.number,
};

export default MessagesPage;
