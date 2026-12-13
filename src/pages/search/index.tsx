import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import { useSearchParams } from 'next/navigation';
import { getSkipperHref } from 'utils/url-helpers';
import NoResults from 'components/general/search/no-results';
import ResultsGrid from 'components/general/search/results-grid';
import SearchLayout from 'components/public/search/search-layout';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import useSearchResults, { serverRenderSearch } from 'hooks/search/use-search-results';
import ResultTile from 'components/public/search/result-tile';
import { asCount, useSearchFilters } from 'hooks/search-hooks';

const SearchBusinessAccounts = () => {
  const { t, formatDate } = useI18n();
  const params = useSearchParams();
  const filters = useSearchFilters(Product.SKIPPER);
  const skipperParams = { from: filters.from, to: filters.to, place: filters.place, guests: asCount(params.get('guests') ?? undefined) };
  const { results, pagination, loadMore } = useSearchResults(Product.SKIPPER, transformProfileTeaser);
  return (
    <SearchLayout product={Product.SKIPPER}>
      {results?.length === 0 && <NoResults label={t('public.search.no.result')} />}
      {!!results?.length && (
        <ResultsGrid hasMore={pagination.hasMore} loadMore={loadMore}>
          {results?.map(item => (
            <ResultTile
              key={item.id}
              href={getSkipperHref(item.id, skipperParams)}
              photo={item.user?.photo?.medium ?? '/img/user-placeholder.png'}
              name={item.name}
              details={[
                item.completedTrips ? t('BusinessProfileTeaser.completedTrips', { smart_count: item.completedTrips }) : t('BusinessProfileTeaser.newMember'),
                t('public.search.tile.member.since', { date: formatDate(new Date(item.insertedAt), 'MMM yyyy') }),
              ].join(' · ')}
              offer={item.offer}
              priceBasis={item.priceBasis}
            />
          ))}
        </ResultsGrid>
      )}
    </SearchLayout>
  );
};

SearchBusinessAccounts.getInitialProps = serverRenderSearch(Product.SKIPPER);

export default SearchBusinessAccounts;
