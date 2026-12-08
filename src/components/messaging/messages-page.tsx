import useSWR from 'swr';
import { useIdToken } from 'auth/auth-store';
import { paths } from 'actions/paths';
import { useRouter } from 'next/router';
import usePages from 'hooks/use-pages';
import ChatBox from 'components/messaging/chat-box';
import BookingDetails from 'components/messaging/booking-details';
import ConversationsHistory from 'components/messaging/conversations-history';
import useBusinessBookingActions from 'hooks/messaging/use-business-booking-actions';
import { transformConversation, transformConversations, type ApiConversation } from 'utils/transform/transform-messaging';
import styles from 'components/messaging/messages-page.module.scss';

const MessagesPage = ({ conversationId }: { conversationId?: number }) => {
  const router = useRouter();
  const { id: meId } = useIdToken();
  const { data: conversationData, mutate } = useSWR<ApiConversation>(conversationId ? paths.conversation(conversationId) : null);
  const conversation = transformConversation(conversationData, meId);
  const booking = conversation?.booking;
  const { data: bookingMeInfo = { isBusiness: false } } = useSWR<{ isBusiness: boolean }>(booking?.id ? paths.bookingMeInfo(booking.id) : null);
  const [onApprove, onReject, onCancel] = useBusinessBookingActions(booking?.id, mutate);
  const { items, hasMore, loadMore } = usePages<ApiConversation>(paths.conversations);
  const conversations = transformConversations(items, meId);

  if (!conversationId && conversations.length > 0) {
    router.push({ query: { id: conversations[0].id } });
  }

  return (
    <div className={styles.container}>
      <section className={styles.historySection}>
        <ConversationsHistory selected={conversationId} conversations={conversations} loadConversations={hasMore ? loadMore : undefined} />
      </section>
      <section className={styles.chatSection}>
        {conversation && <ChatBox conversationId={conversation.id} participant={conversation.participant} />}
      </section>
      <section className={styles.detailsSection}>
        {conversation && booking && (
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


export default MessagesPage;
