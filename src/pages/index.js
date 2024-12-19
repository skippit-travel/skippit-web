import { HomeLandingPageMode } from 'utils/env-vars';
import LayoutDefault from 'components/layout/LayoutDefault';
import SearchWidget from 'components/public/search/SearchWidget';
import InfoBanners from 'components/layout/infobanners/InfoBanners';
import LaunchNewsletterClientPage from 'pages/newsletter/launch/client';
import { useSearchFilters, useSearchOptions, useSearch } from 'hooks/search-hooks';

export default function Home() {
  const options = useSearchOptions();
  const filters = useSearchFilters();
  const onSearch = useSearch();

  return (
    <>
      {HomeLandingPageMode ? (
        <LaunchNewsletterClientPage />
      ) : (
        <LayoutDefault fullWidth>
          <SearchWidget locations={options.locations} licenceTypes={options.licenceTypes} filters={filters} onSearch={onSearch} />
          <InfoBanners />
        </LayoutDefault>
      )}
    </>
  );
}
