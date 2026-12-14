import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import { getYachtHref } from 'utils/url-helpers';
import Link from 'next/link';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import { paths } from 'actions/paths';
import { parseDateOnly } from 'utils/date';
import { formatSearchFilters, isDayRange } from 'utils/helpers/search-helpers';
import type * as Api from 'utils/shapes/api-types';
import type { SearchFilters } from 'utils/types/search';
import ROUTES from 'utils/vars/routes';
import ResultsGrid from 'components/general/search/results-grid';
import SearchLayout from 'components/public/search/search-layout';
import ResultTile from 'components/public/search/result-tile';
import { transformYachtResult } from 'utils/transform/transform-yacht';
import useSearchResults, { serverRenderSearch } from 'hooks/search/use-search-results';
import { useSearchFilters } from 'hooks/search-hooks';

const NoYachts = ({ filters }: { filters: SearchFilters }) => {
  const { t, formatDate } = useI18n();
  const { query } = useRouter();
  const { from, to, priceFrom, priceTo, ...other } = query;
  const dated = isDayRange(from, to);
  const { data } = useSWR<Api.YachtDatesResponse[]>(dated ? [paths.nearbyYachtDates, formatSearchFilters(filters)] : null);
  const day = (date: string) => formatDate(parseDateOnly(date), 'EEE d MMM yyyy');

  return (
    <div className="flex flex-col items-center gap-5 rounded-panel bg-tint px-6 py-12 text-center font-sans">
      <p className="m-0 text-lg text-ink">{t(dated ? 'public.search.yachts.unavailable' : 'public.search.yachts.none')}</p>
      {!!data?.length && (
        <div className="flex flex-col items-center gap-3">
          <p className="m-0 font-semibold text-body">{t('public.search.yachts.nearby')}</p>
          {data.map(dates => (
            <Link
              key={dates.from}
              href={{ pathname: ROUTES.SEARCH_YACHTS, query: { ...query, ...dates } }}
              className="w-full rounded-control border border-line bg-white px-4 py-3 font-semibold text-primary no-underline hover:border-primary"
            >
              {day(dates.from)} – {day(dates.to)}
            </Link>
          ))}
        </div>
      )}
      {dated && (
        <Link href={{ pathname: ROUTES.SEARCH_YACHTS, query: other }} className="font-semibold text-primary underline">
          {t(priceFrom || priceTo ? 'public.search.yachts.browse.no.price' : 'public.search.yachts.browse')}
        </Link>
      )}
    </div>
  );
};

const SearchYachtsPage = () => {
  const { t } = useI18n();
  const filters = useSearchFilters(Product.YACHT);
  const { results, pagination, loadMore } = useSearchResults(Product.YACHT, transformYachtResult);
  return (
    <SearchLayout product={Product.YACHT}>
      {results?.length === 0 && <NoYachts filters={filters} />}
      {!!results?.length && (
        <ResultsGrid hasMore={pagination.hasMore} loadMore={loadMore}>
          {results?.map(item => (
            <ResultTile
              key={item.id}
              href={getYachtHref(item.id, {
                from: filters.from,
                to: filters.to,
                guests: filters.guests,
                departure: item.departures?.length === 1 ? item.departures[0].ref : undefined,
              })}
              photo={item.image?.medium ?? '/img/image-placeholder.jpg'}
              name={item.name}
              details={[
                item.category?.name,
                item.maxPersons && t('yacht.capacity.guests', { smart_count: item.maxPersons }),
                item.departures?.map(departure => departure.name).join(', '),
              ]
                .filter(Boolean)
                .join(' · ')}
              offer={item.offer}
              priceBasis={item.priceBasis}
              stay={item.stay}
            />
          ))}
        </ResultsGrid>
      )}
    </SearchLayout>
  );
};

SearchYachtsPage.getInitialProps = serverRenderSearch(Product.YACHT);

export default SearchYachtsPage;
