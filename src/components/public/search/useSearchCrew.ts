import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import { useSearchFilters } from 'hooks/search-hooks';
import { SkipperTeaserDef } from 'utils/shapes/product/SkipperDef';
import { formatSearchFilters } from 'utils/helpers/search-helpers';
import { transformProfileTeaser } from 'utils/transform/transform-profile';

export default function useSearchCrew() {
  const filters = useSearchFilters();
  const [results, setResults] = useState<SkipperTeaserDef[]>();
  const [pagination, setPagination] = useState({ page: 0, hasMore: false });
  async function loadPage(searchFilters: any, page = 0) {
    const res = await ajaxService.get(Backend.SEARCH_CREW, { ...formatSearchFilters(searchFilters), page });
    setResults(state => [...(page === 0 || !state ? [] : state), ...res.data.content.map((teaser: any) => transformProfileTeaser(teaser))]);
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