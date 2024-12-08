import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import { useSearchFilters } from 'hooks/search-hooks';
import { transformProfileTeaser } from 'utils/transform/transform-profile';

export default function useSearchCrew() {
  const filters = useSearchFilters();
  const [results, setResults] = useState(undefined);
  const [pagination, setPagination] = useState({ page: 0, hasMore: false });
  async function loadPage(searchFilters, page = 0) {
    const _searchFilters = {
      ...searchFilters,
      priceFrom: searchFilters.priceFrom ? searchFilters.priceFrom * 100 : undefined,
      priceTo: searchFilters.priceTo ? searchFilters.priceTo * 100 : undefined,
    };
    const res = await ajaxService.get(Backend.SEARCH_CREW, { ..._searchFilters, page });
    setResults(state => [...(page === 0 ? [] : state), ...res.data.content.map(teaser => transformProfileTeaser(teaser))]);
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