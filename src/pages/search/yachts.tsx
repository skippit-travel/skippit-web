import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import { getYachtHref } from 'utils/url-helpers';
import { useSearchParams } from 'next/navigation';
import NoResults from 'components/general/search/no-results';
import ResultsGrid from 'components/general/search/results-grid';
import SearchLayout from 'components/public/search/search-layout';
import YachtTeaser from 'components/public/product/yacht/yacht-teaser';
import { paths } from 'actions/paths';
import { transformYachtTeaser } from 'utils/transform/transform-yacht';
import useSearchResults from 'hooks/search/use-search-results';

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
          {results?.map(item => <YachtTeaser key={item.id} yacht={item} offer={item.offer} href={getYachtHref(item.id, yachtParams)} />)}
        </ResultsGrid>
      )}
    </SearchLayout>
  );
};

export default SearchYachtsPage;
