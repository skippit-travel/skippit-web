import { uniqBy } from 'lodash';
import useSWR from 'swr';
import useI18n, { type Language } from 'i18n/use-i18n';
import { paths } from 'actions/paths';
import Product from 'utils/vars/product';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';

const NO_PLACES: PlaceDef[] = [];

type Filters = { product?: Product; setup?: boolean; enabled?: boolean };

export default function usePlaceSearch(query: string, { product, setup, enabled = true }: Filters) {
  const { locale } = useI18n();
  const { data = NO_PLACES, isLoading } = useSWR<PlaceDef[]>(
    enabled ? [paths.places, { q: query.trim() || undefined, product, setup: setup || undefined, locale }] : null,
    {
      keepPreviousData: true,
    }
  );
  return { places: data, isLoading };
}

export const featuredPlacesKey = (locale: Language, product: Product = Product.SKIPPER) => [paths.places, { product, locale }] as const;

const FEATURED_PLACES = 6;

export function useFeaturedPlaces() {
  const { locale } = useI18n();
  const { data: skipperPlaces = NO_PLACES } = useSWR<PlaceDef[]>(featuredPlacesKey(locale));
  const { data: yachtPlaces = NO_PLACES } = useSWR<PlaceDef[]>(featuredPlacesKey(locale, Product.YACHT));
  const products = (place: PlaceDef) =>
    [Product.SKIPPER, Product.YACHT].filter(product =>
      (product === Product.SKIPPER ? skipperPlaces : yachtPlaces).some(item => item.ref === place.ref)
    );
  const alternating = Array.from({ length: Math.max(skipperPlaces.length, yachtPlaces.length) }, (_, index) => [
    skipperPlaces[index],
    yachtPlaces[index],
  ]);
  return uniqBy(alternating.flat().filter(Boolean), 'ref')
    .filter(place => place.kind !== 'COUNTRY')
    .slice(0, FEATURED_PLACES)
    .map(place => ({ place, products: products(place) }));
}

export function usePlace(ref?: string | null) {
  const { locale } = useI18n();
  const { data } = useSWR<PlaceDef>(ref ? [paths.place(ref), { locale }] : null);
  return data;
}
