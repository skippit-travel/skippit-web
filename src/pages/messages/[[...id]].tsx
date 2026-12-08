import withAuth from 'auth/withAuth';
import { useRouter } from 'next/router';
import LayoutDefault from 'components/layout/LayoutDefault';
import MessagesPage from 'components/messaging/MessagesPage';

const ClientMessagesPage = () => {
  const { query } = useRouter();
  return (
    <LayoutDefault fullWidth fullHeight hideFooter>
      <MessagesPage conversationId={Number(query.id?.[0])} />
    </LayoutDefault>
  );
};

export default withAuth(ClientMessagesPage);