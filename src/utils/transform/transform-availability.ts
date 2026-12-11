import { parseDateOnly } from 'utils/date';
import type * as Api from 'utils/shapes/api-types';

export type ApiAvailabilityDate = Api.AvailabilityDateResponse;

export function transformAvailabilityDates(dates?: ApiAvailabilityDate[] | null) {
  if (!dates) return [];
  return dates.map(date => transformAvailabilityDate(date));
}

function transformAvailabilityDate(availabilityDate: ApiAvailabilityDate) {
  return {
    id: availabilityDate.id,
    amount: availabilityDate.amount / 100,
    discount: availabilityDate.discount,
    amountFinal: availabilityDate.amountFinal / 100,
    date: parseDateOnly(availabilityDate.date)
  };
}
