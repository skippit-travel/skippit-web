import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import { useSearchParams } from 'next/navigation';
import { getSkipperHref } from 'utils/url-helpers';
import NoResults from 'components/general/search/no-results';
import ResultsGrid from 'components/general/search/results-grid';
import SearchLayout from 'components/public/search/search-layout';
import { paths } from 'actions/paths';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import useSearchResults from 'hooks/search/use-search-results';
import BusinessProfileTeaser from 'components/public/product/crew/business-profile-teaser';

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
