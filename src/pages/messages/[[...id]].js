import { withAuth } from 'auth';
import { useParams } from 'next/navigation';
import useChatBox from 'components/messaging/useChatBox';
import LayoutDefault from 'components/layout/LayoutDefault';
import MessagesPage from 'components/messaging/MessagesPage';
import useFetchConversation from 'hooks/messaging/useFetchConversation';
import useFetchConversations from 'hooks/messaging/useFetchConversations';

const ClientMessagesPage = () => {
  const { id } = useParams();
  const conversation = useFetchConversation(id?.[0]);
  const conversations = useFetchConversations(id?.[0]);
  const [messages, sendMessage] = useChatBox(conversation?.id);
  return (
    <LayoutDefault fullHeight hideFooter>
      <MessagesPage
        conversation={conversation}
        conversations={conversations}
        messages={messages}
        sendMessage={sendMessage}
      />
    </LayoutDefault>
  );
};

export default withAuth(ClientMessagesPage);