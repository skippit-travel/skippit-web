import useSWR from 'swr';
import { paths } from 'actions/paths';
import { parseDateOnly } from 'utils/date';
import transformOffer from 'utils/transform/booking/transform-offer';
import type * as Api from 'utils/shapes/api-types';

export default function useCheckAvailability(id: number, from?: string, to?: string) {
  const { data: dates } = useSWR<string[]>(id ? [paths.availability, { product: id }] : null);
  const { data: check } = useSWR<Api.AvailabilityCheckResponse>(id && from && to ? [paths.availabilityCheck(id), { from, to }] : null, {
    keepPreviousData: true,
  });
  const availableDates = (dates ?? []).map(parseDateOnly).sort((a, b) => a.getTime() - b.getTime());
  const offer = from && to && check ? transformOffer(check.offer) : undefined;
  return { availableDates, offer };
}
