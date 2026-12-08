import useSWR from 'swr';
import { paths } from 'actions/paths';
import { OfferDef } from 'utils/shapes/offer-shape';
import transformOffer from 'utils/transform/booking/transform-offer';

export default function useCheckAvailability(id: number, from?: string, to?: string) {
  const { data: dates } = useSWR<string[]>(id ? [paths.availability, { product: id }] : null);
  const { data: check } = useSWR<{ offer?: OfferDef }>(id && from && to ? [paths.availabilityCheck(id), { from, to }] : null, {
    keepPreviousData: true,
  });
  const availableDates = (dates ?? []).map(date => new Date(date)).sort((a, b) => a.getTime() - b.getTime());
  const offer = from && to && check ? transformOffer(check.offer) : undefined;
  return { availableDates, offer };
}
