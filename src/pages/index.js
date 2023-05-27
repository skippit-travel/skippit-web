import useI18n from 'i18n/useI18n';
import { HomeLandingPageMode } from 'utils/env-vars';
import LayoutDefault from 'components/layout/LayoutDefault';
import InfoBanners from 'components/layout/infobanners/InfoBanners';
import LaunchNewsletterClientPage from 'pages/newsletter/launch/client';
import MiniSearchAccounts from 'components/public/search/MiniSearchAccounts';
import { useSearchFilters, useSearchOptions, useSearch } from 'components/public/search/search-hooks';

export default function Home() {
  const { t } = useI18n();
  const options = useSearchOptions();
  const filters = useSearchFilters();
  const onSearch = useSearch();

  return (
    <>
      {HomeLandingPageMode ? (
        <LaunchNewsletterClientPage />
      ) : (
        <LayoutDefault fullwidth>
          <MiniSearchAccounts
            locations={options.locations}
            licenceTypes={options.licenceTypes}
            filters={filters}
            onSearch={onSearch}
            t={t}
          />
          <InfoBanners />
        </LayoutDefault>
      )}
    </>
  );
}
