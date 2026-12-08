import { useRouter } from 'next/router';
import usePages from 'hooks/use-pages';
import { parseSearchFilters } from 'hooks/search-hooks';
import { formatSearchFilters } from 'utils/helpers/search-helpers';

export default function useSearchResults<Teaser, T>(path: string, transform: (teaser: Teaser) => T) {
  const { query } = useRouter();
  const { items, hasMore, loadMore } = usePages<Teaser>(path, formatSearchFilters(parseSearchFilters(query)));
  return { results: items?.map(transform), pagination: { hasMore }, loadMore };
}
