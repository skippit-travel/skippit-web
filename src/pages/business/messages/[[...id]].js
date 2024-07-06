import { useRouter } from 'next/router';
import { Permission, withAuth } from 'auth';
import LayoutDefault from 'components/layout/LayoutDefault';
import MessagesPage from 'components/messaging/MessagesPage';

const BusinessMessagesPage = () => {
  const { query } = useRouter();
  return (
    <LayoutDefault isBusinessView fullHeight hideFooter>
      <MessagesPage conversationId={Number(query.id?.[0])} />
    </LayoutDefault>
  );
};

export default withAuth(BusinessMessagesPage, [Permission.BUSINESS]);