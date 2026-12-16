import { useState } from 'react';
import Image from 'next/image';
import useI18n from 'i18n/use-i18n';
import { getPublicConfig } from 'utils/public-config';
import { useSearchOptions } from 'hooks/search-hooks';
import { paths } from 'actions/paths';
import Product from 'utils/vars/product';
import { featuredPlacesKey } from 'hooks/use-place-search';
import { serverRender } from 'actions/server-render';
import LayoutDefault from 'components/layout/layout-default';
import SearchWidget from 'components/public/search/search-widget';
import SailingAreas from 'components/public/home/sailing-areas';
import BookingSteps from 'components/public/home/booking-steps';
import BecomeSkipperBand from 'components/public/home/become-skipper-band';
import LaunchNewsletterClientPage from 'pages/newsletter/launch/client';

export default function Home() {
  const { t } = useI18n();
  const options = useSearchOptions();
  const [product, setProduct] = useState<Product>(Product.SKIPPER);
  const { homeLandingPageMode } = getPublicConfig();
  if (homeLandingPageMode) return <LaunchNewsletterClientPage />;
  return (
    <LayoutDefault title={t('meta.home.title')} description={t('meta.home.description')} fullWidth>
      <section className="mx-auto w-full max-w-page px-4 pt-6 sm:px-6 lg:px-12 lg:pt-10">
        <div className="grid items-center gap-6 md:grid-cols-[.95fr_1.05fr] md:gap-8">
          <div className="md:pb-20">
            <h1 className="max-w-[8em] font-display text-[clamp(2.6rem,5.6vw,4.75rem)] leading-[1.04] font-bold tracking-[-0.05em] text-balance text-ink">
              {t('home.title')}
            </h1>
            <p className="mt-4 max-w-md text-lg leading-snug text-muted lg:mt-6 lg:text-xl">{t('home.subtitle')}</p>
          </div>
          <div className="relative h-44 overflow-hidden rounded-3xl sm:h-60 md:h-[370px] lg:h-[420px]">
            <Image src="/img/home-1920.webp" sizes="(min-width: 1240px) 584px, (min-width: 768px) 50vw, 100vw" fill priority alt="" className="object-cover" />
          </div>
        </div>
        <SearchWidget options={options} product={product} onProductChange={setProduct} />
      </section>
      <SailingAreas key={product} product={product} />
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
