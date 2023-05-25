import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import Button from 'components/general/button/Button';
import SearchLayout from 'components/public/search/SearchLayout';
import YachtTeaser from 'components/public/product/yacht/YachtTeaser';
import useSearchYachts from 'components/public/search/useSearchYachts';
import { GridContainerSC, NoResultsSC, NoResultTextSC, PaginationSC, ResultsSC } from 'components/public/search/search-styled';

const SearchYachtsPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const { results, pagination, loadMore } = useSearchYachts();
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
                  <YachtTeaser
                    key={item.id}
                    yacht={item}
                    params={router.query}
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

export default SearchYachtsPage;