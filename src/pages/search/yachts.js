import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import NoResults from 'components/general/search/NoResults';
import ResultsGrid from 'components/general/search/ResultsGrid';
import SearchLayout from 'components/public/search/SearchLayout';
import YachtTeaser from 'components/public/product/yacht/YachtTeaser';
import useSearchYachts from 'components/public/search/useSearchYachts';

const SearchYachtsPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const { results, pagination, loadMore } = useSearchYachts();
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
                <YachtTeaser
                  key={item.id}
                  yacht={item}
                  params={router.query}
                />
              ))
            }
          </ResultsGrid>
        )
      }
    </SearchLayout>
  );
};

export default SearchYachtsPage;
