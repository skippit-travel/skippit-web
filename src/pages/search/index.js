import qs from 'query-string';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import NoResults from 'components/general/search/NoResults';
import ResultsGrid from 'components/general/search/ResultsGrid';
import SearchLayout from 'components/public/search/SearchLayout';
import useSearchCrew from 'components/public/search/useSearchCrew';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';

const SearchBusinessAccounts = () => {
  const { t } = useI18n();
  const { from, to } = useRouter()?.query ?? {};
  const { results, pagination, loadMore } = useSearchCrew();
  const getProfileHref = id => `${ROUTES.PROFILES}/${id}?${qs.stringify({ from, to })}`;
  return (
    <SearchLayout>
      {
        results?.length === 0 && <NoResults label={t('public.search.no.result')} />
      }
      {
        !!results?.length && (
          <ResultsGrid hasMore={pagination.hasMore} loadMore={loadMore}>
            {
              results?.map(item => (
                <BusinessProfileTeaser
                  key={item.id}
                  account={item}
                  offer={item.offer}
                  href={getProfileHref(item.id)}
                />
              ))
            }
          </ResultsGrid>
        )
      }
    </SearchLayout>
  );
};

export default SearchBusinessAccounts;
