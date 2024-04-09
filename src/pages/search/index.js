import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import ROUTES from 'utils/vars/routes';
import Button from 'components/general/button/Button';
import SearchLayout from 'components/public/search/SearchLayout';
import useSearchCrew from 'components/public/search/useSearchCrew';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';
import { GridContainerSC, NoResultsSC, NoResultTextSC, PaginationSC, ResultsSC } from 'components/public/search/search-styled';
import qs from "query-string";

const SearchBusinessAccounts = () => {
  const { t } = useI18n();
  const { from, to } = useRouter()?.query ?? {};
  const { results, pagination, loadMore } = useSearchCrew();
  const getProfileHref = id => `${ROUTES.PROFILES}/${id}?${qs.stringify({ from, to })}`;
  return (
    <SearchLayout>
      {
        results?.length === 0 && (
          <NoResultsSC>
            <NoResultTextSC>
              {t('public.search.no.result')}
            </NoResultTextSC>
          </NoResultsSC>
        )
      }
      {
        !!results?.length && (
          <ResultsSC>
            <GridContainerSC>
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
            </GridContainerSC>
            {
              pagination.hasMore && (
                <PaginationSC>
                  <Button
                    color="primary"
                    variant="contained"
                    onClick={loadMore}
                  >
                    {t('search.load.more')}
                  </Button>
                </PaginationSC>
              )
            }
          </ResultsSC>
        )
      }
    </SearchLayout>
  );
};

export default SearchBusinessAccounts;
