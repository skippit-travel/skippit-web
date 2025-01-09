import useI18n from 'i18n/useI18n';
import Product from 'utils/vars/Product';
import { getYachtHref } from 'utils/url-helpers';
import { useSearchParams } from 'next/navigation';
import NoResults from 'components/general/search/NoResults';
import ResultsGrid from 'components/general/search/ResultsGrid';
import SearchLayout from 'components/public/search/SearchLayout';
import YachtTeaser from 'components/public/product/yacht/YachtTeaser';
import useSearchYachts from 'components/public/search/useSearchYachts';

const SearchYachtsPage = () => {
  const { t } = useI18n();
  const params = useSearchParams();
  const yachtParams = {
    from: params.get('from') ?? undefined,
    to: params.get('to') ?? undefined,
    destination: params.get('destination') ?? undefined,
    guests: params.get('guests') ?? undefined,
  };
  const { results, pagination, loadMore } = useSearchYachts();
  return (
    <SearchLayout product={Product.YACHT}>
      {results?.length === 0 && <NoResults label={t('public.search.no.result')} />}
      {!!results?.length && (
        <ResultsGrid hasMore={pagination.hasMore} loadMore={loadMore}>
          {results?.map(item => <YachtTeaser key={item.id} yacht={item} href={getYachtHref(item.id, yachtParams)} />)}
        </ResultsGrid>
      )}
    </SearchLayout>
  );
};

export default SearchYachtsPage;
