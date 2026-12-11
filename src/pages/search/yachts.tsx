import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import { getYachtHref } from 'utils/url-helpers';
import { useSearchParams } from 'next/navigation';
import NoResults from 'components/general/search/no-results';
import ResultsGrid from 'components/general/search/results-grid';
import SearchLayout from 'components/public/search/search-layout';
import ResultTile from 'components/public/search/result-tile';
import { paths } from 'actions/paths';
import { transformYachtTeaser } from 'utils/transform/transform-yacht';
import useSearchResults, { serverRenderSearch } from 'hooks/search/use-search-results';

const SearchYachtsPage = () => {
  const { t } = useI18n();
  const params = useSearchParams();
  const yachtParams = {
    from: params.get('from') ?? undefined,
    to: params.get('to') ?? undefined,
    guests: params.get('guests') ?? undefined,
  };
  const { results, pagination, loadMore } = useSearchResults(paths.searchYachts, transformYachtTeaser);
  return (
    <SearchLayout product={Product.YACHT}>
      {results?.length === 0 && <NoResults label={t('public.search.no.result')} />}
      {!!results?.length && (
        <ResultsGrid hasMore={pagination.hasMore} loadMore={loadMore}>
          {results?.map(item => (
            <ResultTile
              key={item.id}
              href={getYachtHref(item.id, yachtParams)}
              photo={item.image?.medium ?? '/img/image-placeholder.jpg'}
              name={item.name}
              offer={item.offer}
            />
          ))}
        </ResultsGrid>
      )}
    </SearchLayout>
  );
};

SearchYachtsPage.getInitialProps = serverRenderSearch(paths.searchYachts);

export default SearchYachtsPage;
