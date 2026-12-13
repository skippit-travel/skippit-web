import Link from 'next/link';
import { MapPin } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import { placeHint } from 'utils/helpers/location-helpers';
import { useFeaturedPlaces } from 'hooks/use-place-search';

const MarinaTiles = () => {
  const { t } = useI18n();
  const featured = useFeaturedPlaces();
  if (!featured.length) return null;
  return (
    <section className="mx-auto w-full max-w-page px-4 pt-12 sm:px-6 lg:px-12 lg:pt-16">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-12">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink lg:text-4xl">{t('home.marinas.title')}</h2>
        <p className="max-w-md text-muted">{t('home.marinas.text')}</p>
      </div>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {featured.map(({ place, products }) => (
          <li key={place.ref} className="flex h-full min-h-28 flex-col justify-between gap-6 rounded-panel bg-tint p-5">
            <MapPin className="size-5 text-primary" aria-hidden />
            <span>
              <span className="block font-display text-xl font-semibold tracking-tight text-ink">{place.name}</span>
              {place.ancestors.length > 0 && <span className="block text-sm text-muted">{placeHint(place)}</span>}
              <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                {products.map(product => (
                  <Link
                    key={product}
                    href={{ pathname: ROUTES.SEARCH_BY_PRODUCT(product), query: { place: place.ref } }}
                    aria-label={t(`home.marinas.link.${product}.label`, { place: place.name })}
                    className="text-[15px] font-semibold text-primary no-underline hover:underline"
                  >
                    {t(`home.marinas.link.${product}`)}
                  </Link>
                ))}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MarinaTiles;
