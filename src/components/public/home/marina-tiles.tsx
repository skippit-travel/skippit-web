import Link from 'next/link';
import { MapPin } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Product from 'utils/vars/product';
import { placeHint } from 'utils/helpers/location-helpers';
import { useFeaturedPlaces } from 'hooks/use-place-search';

const MarinaTiles = () => {
  const { t } = useI18n();
  const places = useFeaturedPlaces();
  if (!places.length) return null;
  return (
    <section className="mx-auto w-full max-w-page px-4 pt-12 sm:px-6 lg:px-12 lg:pt-16">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-12">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink lg:text-4xl">{t('home.marinas.title')}</h2>
        <p className="max-w-md text-muted">{t('home.marinas.text')}</p>
      </div>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {places.map(place => (
          <li key={place.ref}>
            <Link
              href={{ pathname: ROUTES.SEARCH_BY_PRODUCT(Product.SKIPPER), query: { place: place.ref } }}
              className="group relative flex h-full min-h-28 flex-col justify-between gap-6 overflow-hidden rounded-panel bg-tint p-5 no-underline hover:bg-tint-strong"
            >
              <MapPin className="size-5 text-primary" aria-hidden />
              <span>
                <span className="block font-display text-xl font-semibold tracking-tight text-ink">{place.name}</span>
                {place.ancestors.length > 0 && <span className="block text-sm text-muted">{placeHint(place)}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MarinaTiles;
