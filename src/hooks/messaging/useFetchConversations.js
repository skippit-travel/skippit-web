import { useIdToken } from 'auth';
import { useRouter } from 'next/router';
import { useState, useEffect, useCallback, useRef } from 'react';
import { Backend, ajaxService } from 'actions';
import { transformConversations } from 'utils/transform/transform-messaging';

export default function useFetchConversations(id) {
  const tokenId = useIdToken();
  const router = useRouter();
  const loading = useRef(false);
  const [conversations, setConversations] = useState([]);
  const [pagination, setPagination] = useState({ page: 0, hasMore: false });

  const fetchConversations = useCallback(async (meId, page = 0) => {
    if (loading.current) return;
    loading.current = true;
    const res = await ajaxService.get(Backend.CONVERSATIONS, { page });
    setConversations(state => [...(page === 0 ? [] : state), ...transformConversations(res.data.content, meId)]);
    setPagination({
      page: res.data.page.number,
      hasMore: res.data.page.number < res.data.page.totalPages - 1,
    });
    loading.current = false;
  }, []);

  const loadMore = useCallback(
    () => fetchConversations(tokenId.id, pagination.page + 1),
    [tokenId.id, pagination.page, fetchConversations]
  );

  useEffect(() => {
    !conversations.length && fetchConversations(tokenId.id);
  }, [id, tokenId.id, conversations.length, fetchConversations]);

  // if no conversation is selected, select the first one
  if (!id && conversations.length > 0) {
    router.push({ query: { id: conversations[0].id } });
  }

  return [conversations, pagination.hasMore && !loading.current ? loadMore : null];
}
