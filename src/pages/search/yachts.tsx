import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import { getYachtHref } from 'utils/url-helpers';
import { useSearchParams } from 'next/navigation';
import NoResults from 'components/general/search/no-results';
import ResultsGrid from 'components/general/search/results-grid';
import SearchLayout from 'components/public/search/search-layout';
import ResultTile from 'components/public/search/result-tile';
import { transformYachtResult } from 'utils/transform/transform-yacht';
import useSearchResults, { serverRenderSearch } from 'hooks/search/use-search-results';

const SearchYachtsPage = () => {
  const { t } = useI18n();
  const params = useSearchParams();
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
                from: (params.get('to') && params.get('from')) || undefined,
                to: (params.get('from') && params.get('to')) || undefined,
                guests: params.get('guests') ?? undefined,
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
