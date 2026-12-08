import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { ParsedUrlQuery } from 'querystring';
import { ajaxService } from 'actions';
import { parseSearchFilters } from 'hooks/search-hooks';
import { formatSearchFilters } from 'utils/helpers/search-helpers';

type SearchCall = { url: string };

async function fetchPage<T>(call: SearchCall, transform: (teaser: any) => T, query: ParsedUrlQuery, page: number) {
  const res = await ajaxService.get(call, { ...formatSearchFilters(parseSearchFilters(query)), page });
  return {
    items: res.data.content.map(transform) as T[],
    pagination: { page: res.data.page.number, hasMore: res.data.page.number < res.data.page.totalPages - 1 },
  };
}

export default function useSearchResults<T>(call: SearchCall, transform: (teaser: any) => T) {
  const { query } = useRouter();
  const [results, setResults] = useState<T[]>();
  const [pagination, setPagination] = useState({ page: 0, hasMore: false });

  useEffect(() => {
    fetchPage(call, transform, query, 0).then(({ items, pagination }) => {
      setResults(items);
      setPagination(pagination);
    });
  }, [call, transform, query]);

  async function loadMore() {
    const next = await fetchPage(call, transform, query, pagination.page + 1);
    setResults(state => [...(state ?? []), ...next.items]);
    setPagination(next.pagination);
  }

  return { results, pagination, loadMore };
}
