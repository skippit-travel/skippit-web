export function transformAvailability(availability) {
  return {
    id: availability.id,
    eurocents: availability.eurocents / 100,
    items: availability.items,
  };
}

export function transformAvailabilityConfig(config) {
  return {
    id: config.id,
    minDays: config.minDays,
    maxDays: config.maxDays,
    requireApproval: config.requireApproval,
    availabilities: config.availabilities.map(av => transformAvailability(av)),
  };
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
    availabilities: config.availabilities.map(av => revertAvailability(av)),
  };
}
