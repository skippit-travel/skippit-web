import { useState, useEffect } from 'react';
import { Backend, ajaxService} from 'actions';

export default function useFetchConversation(id) {
  const [conversation, setConversation] = useState(null);

  useEffect(() => {
    const fetchConversation = async () => {
      const res = await ajaxService.get(Backend.CONVERSATIONS, id);
      setConversation(res.data);
    };

    id && fetchConversation();
  }, [id]);

  return conversation;
}