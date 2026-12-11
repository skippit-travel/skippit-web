import { parseDateOnly } from 'utils/date';

export type ApiAvailabilityDate = { id: number; amount: number; discount: number; amountFinal: number; date: string };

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
