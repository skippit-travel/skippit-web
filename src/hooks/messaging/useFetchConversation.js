import { useIdToken } from 'auth';
import { useState, useEffect } from 'react';
import { Backend, ajaxService} from 'actions';
import { transformConversation } from 'utils/transform/transform-messaging';

export default function useFetchConversation(id) {
  const tokenId = useIdToken();
  const [conversation, setConversation] = useState(null);

  useEffect(() => {
    const fetchConversation = async () => {
      const res = await ajaxService.get(Backend.CONVERSATIONS, id);
      setConversation(transformConversation(res.data, tokenId.id));
    };

    id && fetchConversation();
  }, [id, tokenId.id]);

  return conversation;
}