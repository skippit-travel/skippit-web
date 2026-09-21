import { getPublicConfig } from 'utils/public-config';
import { useSearchOptions } from 'hooks/search-hooks';
import LayoutDefault from 'components/layout/LayoutDefault';
import SearchWidget from 'components/public/search/SearchWidget';
import InfoBanners from 'components/layout/infobanners/InfoBanners';
import LaunchNewsletterClientPage from 'pages/newsletter/launch/client';

export default function Home() {
  const options = useSearchOptions();
  const { homeLandingPageMode } = getPublicConfig();
  return (
    <>
      {homeLandingPageMode ? (
        <LaunchNewsletterClientPage />
      ) : (
        <LayoutDefault fullWidth>
          <SearchWidget options={options} />
          <InfoBanners />
        </LayoutDefault>
      )}
    </>
  );
}
