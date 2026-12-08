import useSWR from 'swr';
import PropTypes from 'prop-types';
import { useIdToken } from 'auth';
import { paths } from 'actions/paths';
import { useRouter } from 'next/router';
import usePages from 'hooks/usePages';
import ChatBox from 'components/messaging/ChatBox';
import BookingDetails from 'components/messaging/BookingDetails';
import ConversationsHistory from 'components/messaging/ConversationsHistory';
import useBusinessBookingActions from 'hooks/messaging/useBusinessBookingActions';
import { transformConversation, transformConversations } from 'utils/transform/transform-messaging';
import styles from 'components/messaging/MessagesPage.module.scss';

const MessagesPage = ({ conversationId }) => {
  const router = useRouter();
  const { id: meId } = useIdToken();
  const { data: conversationData, mutate } = useSWR(conversationId ? paths.conversation(conversationId) : null);
  const conversation = transformConversation(conversationData, meId);
  const booking = conversation?.booking;
  const { data: bookingMeInfo = { isBusiness: false } } = useSWR(booking?.id ? paths.bookingMeInfo(booking.id) : null);
  const [onApprove, onReject, onCancel] = useBusinessBookingActions(booking?.id, mutate);
  const { items, hasMore, loadMore } = usePages(paths.conversations);
  const conversations = transformConversations(items, meId);

  if (!conversationId && conversations.length > 0) {
    router.push({ query: { id: conversations[0].id } });
  }

  return (
    <div className={styles.container}>
      <section className={styles.historySection}>
        <ConversationsHistory selected={conversationId} conversations={conversations} loadConversations={hasMore ? loadMore : null} />
      </section>
      <section className={styles.chatSection}>
        {conversation && <ChatBox conversationId={conversation.id} participant={conversation.participant} />}
      </section>
      <section className={styles.detailsSection}>
        {conversation && (
          <BookingDetails
            product={booking.product}
            booking={booking}
            bookingMeInfo={bookingMeInfo}
            onApprove={onApprove}
            onReject={onReject}
            onCancel={onCancel}
          />
        )}
      </section>
    </div>
  );
};

MessagesPage.propTypes = {
  conversationId: PropTypes.number,
};

export default MessagesPage;
