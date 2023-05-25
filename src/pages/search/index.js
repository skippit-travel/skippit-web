import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import Button from 'components/general/button/Button';
import SearchLayout from 'components/public/search/SearchLayout';
import useSearchCrew from 'components/public/search/useSearchCrew';
import BusinessProfileTeaser from 'components/public/product/crew/BusinessProfileTeaser';
import { GridContainerSC, NoResultsSC, NoResultTextSC, PaginationSC, ResultsSC } from 'components/public/search/search-styled';

const SearchBusinessAccounts = () => {
  const { t } = useI18n();
  const router = useRouter();
  const { results, pagination, loadMore } = useSearchCrew();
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
                    params={router.query}
                    t={t}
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
