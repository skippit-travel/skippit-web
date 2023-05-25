import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import { useSearchFilters } from 'components/public/search/search-hooks';

export default function useSearchCrew() {
  const filters = useSearchFilters();
  const [results, setResults] = useState(undefined);
  const [pagination, setPagination] = useState({ hasMore: false, page: 0 });
  async function loadPage(searchFilters, page = 0) {
    const res = await ajaxService.get(Backend.SEARCH_PROFILES, { ...searchFilters, page });
    setResults(state => [...(page === 0 ? [] : state), ...res.data.content.map(teaser => transformProfileTeaser(teaser))]);
    setPagination({
      hasMore: !res.data.last,
      page: res.data.number,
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