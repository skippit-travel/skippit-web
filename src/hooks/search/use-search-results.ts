import { useRouter } from 'next/router';
import type { ParsedUrlQuery } from 'querystring';
import { paths } from 'actions/paths';
import { serverRender } from 'actions/server-render';
import usePages, { getPageKey } from 'hooks/use-pages';
import { parseSearchFilters } from 'hooks/search-hooks';
import { formatSearchFilters } from 'utils/helpers/search-helpers';

const toApiQuery = (query: ParsedUrlQuery) => formatSearchFilters(parseSearchFilters(query));

export default function useSearchResults<Teaser, T>(path: string, transform: (teaser: Teaser) => T) {
  const { query } = useRouter();
  const { items, hasMore, loadMore } = usePages<Teaser>(path, toApiQuery(query));
  return { results: items?.map(transform), pagination: { hasMore }, loadMore };
}

export const serverRenderSearch = (path: string) =>
  serverRender((query, locale) => [
    { key: getPageKey(path, toApiQuery(query), 0), paged: true },
    ...(typeof query.place === 'string' && query.place ? [{ key: [paths.place(query.place), { locale }] as const, optional: true }] : []),
    { key: paths.commonsLanguages },
  ]);
