import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import { getYachtHref } from 'utils/url-helpers';
import NoResults from 'components/general/search/no-results';
import ResultsGrid from 'components/general/search/results-grid';
import SearchLayout from 'components/public/search/search-layout';
import ResultTile from 'components/public/search/result-tile';
import { transformYachtResult } from 'utils/transform/transform-yacht';
import useSearchResults, { serverRenderSearch } from 'hooks/search/use-search-results';
import { useSearchFilters } from 'hooks/search-hooks';

const SearchYachtsPage = () => {
  const { t } = useI18n();
  const filters = useSearchFilters(Product.YACHT);
  const { results, pagination, loadMore } = useSearchResults(Product.YACHT, transformYachtResult);
  return (
    <SearchLayout product={Product.YACHT}>
      {results?.length === 0 && <NoResults label={t('public.search.no.result')} />}
      {!!results?.length && (
        <ResultsGrid hasMore={pagination.hasMore} loadMore={loadMore}>
          {results?.map(item => (
            <ResultTile
              key={item.id}
              href={getYachtHref(item.id, {
                from: filters.from as string | undefined,
                to: filters.to as string | undefined,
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
            />
          ))}
        </ResultsGrid>
      )}
    </SearchLayout>
  );
};

SearchYachtsPage.getInitialProps = serverRenderSearch(Product.YACHT);

export default SearchYachtsPage;
