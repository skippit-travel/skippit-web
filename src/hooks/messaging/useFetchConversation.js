import { useIdToken } from 'auth';
import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import { transformConversation } from 'utils/transform/transform-messaging';

export default function useFetchConversation(id) {
  const tokenId = useIdToken();
  const [booking, setBooking] = useState(null);
  const [conversation, setConversation] = useState(null);

  useEffect(() => {
    const fetchConversation = async () => {
      const res = await ajaxService.get(Backend.CONVERSATIONS, id);
      const { booking, ...restConversation } = transformConversation(res.data, tokenId.id);
      setBooking(booking)
      setConversation(restConversation);
    };

    id && fetchConversation();
  }, [id, tokenId.id]);

  return {
    conversation,
    booking,
    updateBooking: updatedBooking => setBooking(updatedBooking)
  };
}