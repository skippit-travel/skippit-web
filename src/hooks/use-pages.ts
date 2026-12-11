import useSWRInfinite from 'swr/infinite';
import { Page, Query, fetcher } from 'actions/api';
import { trackLoading } from 'components/general/loading/loading-store';

export const getPageKey = (path: string, query: Query, index: number): [string, Query] => [path, { ...query, page: index }];

const isLastPage = (page: Page<unknown>) => page.page.number >= page.page.totalPages - 1;

export default function usePages<T>(path: string | null, query: Query = {}, fetch: (key: [string, Query]) => Promise<Page<T>> = fetcher) {
  const { data, setSize, mutate } = useSWRInfinite<
    Page<T>,
    Error,
    (index: number, previous: Page<T> | null) => [string, Query] | null
  >((index, previous) => (!path || (previous && isLastPage(previous)) ? null : getPageKey(path, query, index)), key => (key[1].page ? trackLoading(fetch(key)) : fetch(key)));
  const last = data?.at(-1);
  return {
    items: data?.flatMap(page => page.content),
    hasMore: !!last && !isLastPage(last),
    loadMore: () => setSize((data?.length ?? 0) + 1),
    mutate,
  };
}
