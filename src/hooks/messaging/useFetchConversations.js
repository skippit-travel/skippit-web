import {useIdToken} from 'auth';
import routes from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import { transformConversations } from 'utils/transform/transform-messaging';

export default function useFetchConversations(id, isBusiness = false) {
  const tokenId = useIdToken();
  const router = useRouter();
  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    const fetchConversations = async () => {
      const res = await ajaxService.get(Backend.CONVERSATIONS);
      setConversations(transformConversations(res.data.content, tokenId.id));
    };

    !conversations.length && fetchConversations();
  }, [id, tokenId.id, conversations.length, isBusiness, router]);

  // if no conversation is selected, select the first one
  if (!id && conversations.length > 0) {
    router.push(`${isBusiness ? routes.BUSINESS_MESSAGES : routes.MESSAGES}/${conversations[0].id}`);
  }

  return conversations;
}