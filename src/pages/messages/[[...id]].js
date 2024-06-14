import { withAuth } from 'auth';
import { useParams } from 'next/navigation';
import LayoutDefault from 'components/layout/LayoutDefault';
import MessagesPage from 'components/messaging/MessagesPage';
import useFetchConversations from 'hooks/messaging/useFetchConversations';

const ClientMessagesPage = () => {
  const { id } = useParams();
  const [conversations, loadConversations] = useFetchConversations(id?.[0]);
  return (
    <LayoutDefault fullHeight hideFooter>
      <MessagesPage
        conversationId={id?.[0]}
        conversations={conversations}
        loadConversations={loadConversations}
      />
    </LayoutDefault>
  );
};

export default withAuth(ClientMessagesPage);