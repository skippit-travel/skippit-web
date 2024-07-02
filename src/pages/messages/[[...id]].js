import { withAuth } from 'auth';
import { useParams } from 'next/navigation';
import LayoutDefault from 'components/layout/LayoutDefault';
import MessagesPage from 'components/messaging/MessagesPage';

const ClientMessagesPage = () => {
  const { id } = useParams();
  return (
    <LayoutDefault fullwidth fullHeight hideFooter>
      <MessagesPage conversationId={Number(id?.[0])} />
    </LayoutDefault>
  );
};

export default withAuth(ClientMessagesPage);