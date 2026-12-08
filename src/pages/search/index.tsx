import useI18n from 'i18n/useI18n';
import Product from 'utils/vars/Product';
import { useSearchParams } from 'next/navigation';
import { getSkipperHref } from 'utils/url-helpers';
import NoResults from 'components/general/search/NoResults';
import ResultsGrid from 'components/general/search/ResultsGrid';
import SearchLayout from 'components/public/search/SearchLayout';
import { paths } from 'actions/paths';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import useSearchResults from 'components/public/search/useSearchResults';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';

const SearchBusinessAccounts = () => {
  const { t } = useI18n();
  const params = useSearchParams();
  const skipperParams = {
    from: params.get('from') ?? undefined,
    to: params.get('to') ?? undefined,
    departure: params.get('locations') ?? undefined,
    guests: params.get('guests') ?? undefined,
  };
  const { results, pagination, loadMore } = useSearchResults(paths.searchCrew, transformProfileTeaser);
  return (
    <SearchLayout product={Product.SKIPPER}>
      {results?.length === 0 && <NoResults label={t('public.search.no.result')} />}
      {!!results?.length && (
        <ResultsGrid hasMore={pagination.hasMore} loadMore={loadMore}>
          {results?.map(item => (
            <BusinessProfileTeaser key={item.id} account={item} offer={item.offer} href={getSkipperHref(item.id, skipperParams)} />
          ))}
        </ResultsGrid>
      )}
    </SearchLayout>
  );
};

export default SearchBusinessAccounts;
