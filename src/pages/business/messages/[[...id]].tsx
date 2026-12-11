import { useRouter } from 'next/router';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import LayoutDefault from 'components/layout/layout-default';
import MessagesPage from 'components/messaging/messages-page';

const BusinessMessagesPage = () => {
  const { query } = useRouter();
  return (
    <LayoutDefault isBusinessView fullWidth fullHeight hideFooter>
      <MessagesPage conversationId={query.id ? Number(query.id[0]) : undefined} />
    </LayoutDefault>
  );
};

export default withAuth(BusinessMessagesPage, [Permission.BUSINESS]);