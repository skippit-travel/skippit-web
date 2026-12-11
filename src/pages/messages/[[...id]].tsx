import withAuth from 'auth/with-auth';
import { useRouter } from 'next/router';
import LayoutDefault from 'components/layout/layout-default';
import MessagesPage from 'components/messaging/messages-page';

const ClientMessagesPage = () => {
  const { query } = useRouter();
  return (
    <LayoutDefault fullWidth fullHeight hideFooter>
      <MessagesPage conversationId={query.id ? Number(query.id[0]) : undefined} />
    </LayoutDefault>
  );
};

export default withAuth(ClientMessagesPage);