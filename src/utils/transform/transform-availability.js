import { getNoTime } from 'utils/date';

export function transformAvailabilityDates(dates) {
  if (!dates) return [];
  return dates.map(date => transformAvailabilityDate(date));
}

function transformAvailabilityDate(availabilityDate) {
  return {
    id: availabilityDate.id,
    amount: availabilityDate.amount / 100,
    discount: availabilityDate.discount,
    amountFinal: availabilityDate.amountFinal / 100,
    date: getNoTime(availabilityDate.date)
  };
}
