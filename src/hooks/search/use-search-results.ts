import { useRouter } from 'next/router';
import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import type { ParsedUrlQuery } from 'querystring';
import { paths } from 'actions/paths';
import { serverRender } from 'actions/server-render';
import usePages, { getPageKey } from 'hooks/use-pages';
import { parseSearchFilters } from 'hooks/search-hooks';
import { formatSearchFilters } from 'utils/helpers/search-helpers';

const toApiQuery = (query: ParsedUrlQuery, product: Product, locale: string) => ({
  ...formatSearchFilters(parseSearchFilters(query, product)),
  locale,
});

export default function useSearchResults<Teaser, T>(product: Product, transform: (teaser: Teaser) => T) {
  const { query } = useRouter();
  const { locale } = useI18n();
  const { items, hasMore, loadMore, error, mutate } = usePages<Teaser>(searchPath(product), toApiQuery(query, product, locale));
  return { results: items?.map(transform), hasMore, loadMore, error, retry: () => mutate() };
}

const searchPath = (product: Product) => (product === Product.YACHT ? paths.searchYachts : paths.searchCrew);

export const serverRenderSearch = (product: Product) =>
  serverRender((query, locale) => [
    { key: getPageKey(searchPath(product), toApiQuery(query, product, locale), 0), paged: true },
    ...(typeof query.place === 'string' && query.place ? [{ key: [paths.place(query.place), { locale }] as const, optional: true }] : []),
    { key: paths.commonsLanguages },
    ...(product === Product.YACHT ? [{ key: [paths.yachtCategories, { locale }] as const, optional: true }] : []),
  ]);
