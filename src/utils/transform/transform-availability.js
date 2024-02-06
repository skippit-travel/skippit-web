import { getNoTime } from 'utils/date';

export function transformAvailability(availability) {
  if (!availability) return undefined;
  const configTransformed = {};
  if (availability.id) configTransformed.id = availability.id;
  configTransformed.minDays = availability.minDays?.toString() ?? '';
  configTransformed.maxDays = availability.maxDays?.toString() ?? '';
  configTransformed.requireApproval = availability.requireApproval ?? true;
  return configTransformed;
}

export function transformAvailabilityDates(dates) {
  if (!dates) return [];
  return dates.map(date => transformAvailabilityDate(date));
}

export function transformAvailabilityDate(availabilityDate) {
  return {
    id: availabilityDate.id,
    amount: availabilityDate.amount / 100,
    discount: availabilityDate.discount,
    amountFinal: availabilityDate.amountFinal / 100,
    date: getNoTime(availabilityDate.date)
  };
}
