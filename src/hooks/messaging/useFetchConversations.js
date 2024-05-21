import routes from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';

export default function useFetchConversations(id, isBusiness = false) {
  const router = useRouter();
  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    const fetchConversations = async () => {
      const res = await ajaxService.get(isBusiness ? Backend.BUSINESS_CONVERSATIONS : Backend.CLIENT_CONVERSATIONS);
      setConversations(res.data.content);
    };

    if (!conversations.length) {
      fetchConversations();
    }
  }, [id, conversations.length, isBusiness, router]);

  // if no conversation is selected, select the first one
  if (!id && conversations.length > 0) {
    router.push(`${isBusiness ? routes.BUSINESS_MESSAGES : routes.MESSAGES}/${conversations[0].id}`);
  }

  return conversations;
}