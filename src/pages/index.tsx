import useI18n from 'i18n/use-i18n';
import { getPublicConfig } from 'utils/public-config';
import { useSearchOptions } from 'hooks/search-hooks';
import { paths } from 'actions/paths';
import Product from 'utils/vars/product';
import { featuredPlacesKey } from 'hooks/use-place-search';
import { serverRender } from 'actions/server-render';
import LayoutDefault from 'components/layout/layout-default';
import SearchWidget from 'components/public/search/search-widget';
import MarinaTiles from 'components/public/home/marina-tiles';
import BookingSteps from 'components/public/home/booking-steps';
import BecomeSkipperBand from 'components/public/home/become-skipper-band';
import LaunchNewsletterClientPage from 'pages/newsletter/launch/client';

export default function Home() {
  const { t } = useI18n();
  const options = useSearchOptions();
  const { homeLandingPageMode } = getPublicConfig();
  if (homeLandingPageMode) return <LaunchNewsletterClientPage />;
  return (
    <LayoutDefault title={t('meta.home.title')} description={t('meta.home.description')} fullWidth tintedHeader>
      <section className="bg-[linear-gradient(to_bottom,var(--color-tint)_calc(100%-5rem),transparent_calc(100%-5rem))]">
        <div className="mx-auto max-w-page px-4 pt-6 sm:px-6 lg:px-12 lg:pt-10">
          <div className="mb-8 flex flex-col gap-4 lg:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h1 className="max-w-2xl font-display text-5xl leading-[1.02] font-semibold tracking-tight text-ink lg:text-7xl">
              {t('home.title')}
            </h1>
            <p className="max-w-md text-lg text-body lg:pb-2">{t('home.subtitle')}</p>
          </div>
          <SearchWidget options={options} />
        </div>
      </section>
      <MarinaTiles />
      <BookingSteps />
      <BecomeSkipperBand />
    </LayoutDefault>
  );
}

Home.getInitialProps = serverRender((query, locale) => [
  { key: featuredPlacesKey(locale) },
  { key: featuredPlacesKey(locale, Product.YACHT), optional: true },
  { key: paths.commonsLanguages },
  { key: [paths.yachtCategories, { locale }] as const, optional: true },
]);
