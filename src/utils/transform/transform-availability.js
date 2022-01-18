import { getDate, now, compareAsc } from 'utils/date';

export function transformAvailability(availability) {
  if (!availability) return undefined;
  const dateNow = now();
  return {
    id: availability.id,
    eurocents: availability.eurocents / 100,
    // Filter out all past dates
    items: availability.items.filter(item => compareAsc(dateNow, getDate(item.date)) < 1),
  };
}

export function transformAvailabilityConfig(config) {
  if (!config) return undefined;

  const configTransformed = {};
  if (config.id) configTransformed.id = config.id;
  if (config.minDays) configTransformed.minDays = config.minDays;
  if (config.maxDays) configTransformed.maxDays = config.maxDays;
  if (config.requireApproval) configTransformed.requireApproval = config.requireApproval;
  if (config.availabilities) configTransformed.availabilities = config.availabilities?.map(av => transformAvailability(av));
  return configTransformed;
}

export function revertAvailability(availability) {
  return {
    id: availability.id,
    eurocents: availability.eurocents * 100,
    items: availability.items,
  };
}

export function revertAvailabilityConfig(config) {
  return {
    id: config.id,
    minDays: config.minDays,
    maxDays: config.maxDays,
    requireApproval: config.requireApproval,
    availabilities: config.availabilities?.map(av => revertAvailability(av)),
  };
}
