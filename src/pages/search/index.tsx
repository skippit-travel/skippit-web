import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import { useSearchParams } from 'next/navigation';
import { getSkipperHref } from 'utils/url-helpers';
import { CalendarDays, SearchX } from 'lucide-react';
import Link from 'next/link';
import ROUTES from 'utils/vars/routes';
import ResultsGrid from 'components/general/search/results-grid';
import SearchLayout from 'components/public/search/search-layout';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import useSearchResults, { serverRenderSearch } from 'hooks/search/use-search-results';
import ResultTile from 'components/public/search/result-tile';
import { asCount, useSearchFilters } from 'hooks/search-hooks';

const SearchBusinessAccounts = () => {
  const { t, formatDate } = useI18n();
  const params = useSearchParams();
  const filters = useSearchFilters(Product.SKIPPER);
  const skipperParams = { from: filters.from, to: filters.to, place: filters.place, guests: asCount(params.get('guests') ?? undefined) };
  const { results, ...pagination } = useSearchResults(Product.SKIPPER, transformProfileTeaser);
  return (
    <SearchLayout product={Product.SKIPPER}>
      {results?.length === 0 && !pagination.error ? (
        <div className="flex flex-col items-center gap-4 rounded-panel bg-tint px-6 py-12 text-center">
          <SearchX className="size-8 text-muted" aria-hidden />
          <p className="text-lg text-ink">{t(filters.from ? 'public.search.no.result' : 'public.search.skippers.none')}</p>
          {(filters.from ||
            filters.place ||
            filters.licenceTypes?.length ||
            filters.languages?.length ||
            filters.priceFrom ||
            filters.priceTo) && (
            <Link href={ROUTES.SEARCH_SKIPPERS} className="font-bold text-primary hover:underline">
              {t('public.search.skippers.all')}
            </Link>
          )}
        </div>
      ) : (
        <ResultsGrid {...pagination} portrait>
          {results?.map(item => (
            <ResultTile
              key={item.id}
              href={getSkipperHref(item.id, skipperParams)}
              photo={item.user?.photo?.medium ?? '/img/user-placeholder.png'}
              name={item.name}
              trips={
                item.completedTrips
                  ? t('BusinessProfileTeaser.completedTrips', { smart_count: item.completedTrips })
                  : t('BusinessProfileTeaser.newMember')
              }
              details={
                <>
                  <CalendarDays size={16} className="mr-2 inline align-text-bottom" aria-hidden />
                  {t('public.search.tile.member.since', { date: formatDate(new Date(item.insertedAt), 'MMM yyyy') })}
                </>
              }
              offer={item.offer}
              priceBasis={item.priceBasis}
            />
          ))}
        </ResultsGrid>
      )}
    </SearchLayout>
  );
};

SearchBusinessAccounts.getInitialProps = serverRenderSearch(Product.SKIPPER);

export default SearchBusinessAccounts;
