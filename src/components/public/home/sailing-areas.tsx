import Link from 'next/link';
import { ArrowUpRight, Sailboat, ShipWheel } from 'lucide-react';
import { groupBy } from 'lodash';
import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import ROUTES from 'utils/vars/routes';
import { useFeaturedPlaces } from 'hooks/use-place-search';

type FeaturedPlace = ReturnType<typeof useFeaturedPlaces>[number];

function PlaceLinks({ place, products }: FeaturedPlace) {
  const { t } = useI18n();
  return (
    <div className="flex items-center justify-between gap-2">
      <span>{place.name}</span>
      <span className="flex">
        {products.map(product => {
          const label = t(`home.marinas.link.${product}.label`, { place: place.name });
          const Icon = product === Product.SKIPPER ? ShipWheel : Sailboat;
          return (
            <Link
              key={product}
              href={{ pathname: ROUTES.SEARCH_BY_PRODUCT(product), query: { place: place.ref } }}
              aria-label={label}
              title={label}
              className="flex items-center gap-1 rounded-control px-2 py-2 text-ink hover:bg-tint hover:text-primary"
            >
              <Icon className="size-[18px]" aria-hidden />
              <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
          );
        })}
      </span>
    </div>
  );
}

export default function SailingAreas() {
  const { t } = useI18n();
  const featured = useFeaturedPlaces();
  if (!featured.length) return null;
  const areas = groupBy(featured, ({ place }) =>
    JSON.stringify([place.ancestors.at(-1), place.kind === 'REGION' ? place.name : place.ancestors.at(-2) ?? place.name])
  );
  return (
    <section className="mx-auto w-full max-w-page px-4 pt-12 sm:px-6 lg:px-12 lg:pt-16">
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink">{t('home.marinas.title')}</h2>
      <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {Object.values(areas).slice(0, 6).map(places => {
          const region = places.find(({ place }) => place.kind === 'REGION');
          const towns = places.filter(item => item !== region);
          return (
            <li key={places[0].place.ref} className="border-t border-line pt-3">
              <div className="font-display text-lg font-bold tracking-tight text-ink">
                {region ? <PlaceLinks {...region} /> : towns[0].place.ancestors.at(-2)}
              </div>
              {towns.map(item => (
                <div key={item.place.ref} className={item.place.kind === 'DEPARTURE_POINT' ? 'text-sm text-muted' : 'font-semibold'}>
                  <PlaceLinks {...item} />
                </div>
              ))}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
