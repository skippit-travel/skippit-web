import useSWR from 'swr';
import { MessagesSquare } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { useIdToken } from 'auth/auth-store';
import { paths } from 'actions/paths';
import usePages from 'hooks/use-pages';
import { conversationsRefresh } from 'hooks/messaging/use-unread-count';
import ChatBox from 'components/messaging/chat-box';
import BookingDetails from 'components/messaging/booking-details';
import ConversationsHistory from 'components/messaging/conversations-history';
import useBusinessBookingActions from 'hooks/messaging/use-business-booking-actions';
import { transformConversation, transformConversations, type ApiConversation } from 'utils/transform/transform-messaging';
import type * as Api from 'utils/shapes/api-types';

const MessagesPage = ({ conversationId }: { conversationId?: number }) => {
  const { t } = useI18n();
  const { id: meId } = useIdToken();
  const { data: conversationData, mutate } = useSWR<ApiConversation>(conversationId ? paths.conversation(conversationId) : null);
  const conversation = transformConversation(conversationData, meId);
  const booking = conversation?.booking;
  const { data: bookingMeInfo = { isBusiness: false } } = useSWR<Api.UserInfoDto>(booking?.id ? paths.bookingMeInfo(booking.id) : null);
  const [onApprove, onReject, onCancel] = useBusinessBookingActions(booking?.id, mutate);
  const { items, hasMore, loadMore } = usePages<ApiConversation>(paths.conversations, {}, undefined, { ...conversationsRefresh, revalidateAll: true });
  const conversations = transformConversations(items, meId);
  const details = booking && (
    <BookingDetails booking={booking} isBusiness={!!bookingMeInfo.isBusiness} onApprove={onApprove} onReject={onReject} onCancel={onCancel} />
  );

  return (
    <div className="mx-auto grid min-h-0 w-full max-w-[1600px] flex-1 font-sans text-body lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)_360px]">
      <section className={`min-h-0 overflow-y-auto border-line lg:border-r ${conversationId ? 'max-lg:hidden' : ''}`}>
        <ConversationsHistory
          selected={conversationId}
          conversations={conversations}
          isEmpty={items?.length === 0}
          loadConversations={hasMore ? loadMore : undefined}
        />
      </section>
      <section className={`flex min-h-0 flex-col ${conversationId ? '' : 'max-lg:hidden'}`}>
        {conversation ? (
          <ChatBox key={conversation.id} conversationId={conversation.id} participant={conversation.participant} details={details} />
        ) : (
          !conversationId && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center text-muted">
              <MessagesSquare className="size-10" strokeWidth={1.5} aria-hidden />
              <p className="m-0 text-[15px]">{t('MessagesPage.select')}</p>
            </div>
          )
        )}
      </section>
      <aside className={`min-h-0 overflow-y-auto max-xl:hidden ${details ? 'border-l border-line p-6' : ''}`}>{details}</aside>
    </div>
  );
};

export default MessagesPage;
