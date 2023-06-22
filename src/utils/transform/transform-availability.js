import { getDate, now, compareAsc } from 'utils/date';

export function transformAvailabilityPeriod(period) {
  if (!period) return undefined;
  const dateNow = now();
  return {
    id: period.id,
    amount: period.amount / 100,
    // Filter out all past dates
    dates: period.dates?.filter(date => compareAsc(dateNow, getDate(date)) < 1),
  };
}

export function transformAvailability(availability) {
  if (!availability) return undefined;
  const configTransformed = {};
  if (availability.id) configTransformed.id = availability.id;
  configTransformed.minDays = availability.minDays ?? '';
  configTransformed.maxDays = availability.maxDays ?? '';
  configTransformed.requireApproval = availability.requireApproval ?? true;
  configTransformed.availabilityPeriods = availability.availabilityPeriods?.map(av => transformAvailabilityPeriod(av)) ?? [{ amount: '', dates: [] }];
  return configTransformed;
}

export function revertAvailabilityPeriod(period) {
  return {
    id: period.id,
    amount: period.amount * 100,
    dates: period.dates,
  };
}

export function revertAvailability(availability) {
  return {
    id: availability.id,
    minDays: availability.minDays,
    maxDays: availability.maxDays,
    requireApproval: availability.requireApproval,
    availabilityPeriods: availability.availabilityPeriods?.map(av => revertAvailabilityPeriod(av)),
  };
}
