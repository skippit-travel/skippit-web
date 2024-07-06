import { Permission, withAuth } from 'auth';
import { useParams } from 'next/navigation';
import LayoutDefault from 'components/layout/LayoutDefault';
import MessagesPage from 'components/messaging/MessagesPage';

const BusinessMessagesPage = () => {
  const { id } = useParams();
  return (
    <LayoutDefault isBusinessView fullHeight hideFooter>
      <MessagesPage conversationId={Number(id?.[0])} />
    </LayoutDefault>
  );
};

export default withAuth(BusinessMessagesPage, [Permission.BUSINESS]);