import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import { useSearchFilters } from 'hooks/search-hooks';
import { YachtTeaserDef } from 'utils/shapes/product/YachtShape';
import { formatSearchFilters } from 'utils/helpers/search-helpers';
import { transformYachtTeaser } from 'utils/transform/transform-yacht';

export default function useSearchYachts() {
  const filters = useSearchFilters();
  const [results, setResults] = useState<YachtTeaserDef[]>();
  const [pagination, setPagination] = useState({ page: 0, hasMore: false });
  async function loadPage(searchFilters: any, page = 0) {
    const res = await ajaxService.get(Backend.SEARCH_YACHTS, { ...formatSearchFilters(searchFilters), page });
    setResults(state => [...(page === 0 || !state ? [] : state), ...res.data.content.map((teaser: any) => transformYachtTeaser(teaser))]);
    setPagination({
      page: res.data.page.number,
      hasMore: res.data.page.number < res.data.page.totalPages - 1,
    });
  }

  useEffect(() => {
    loadPage(filters);
  }, [filters]);

  return {
    results,
    pagination,
    loadMore: () => loadPage(filters, pagination.page + 1)
  };
}