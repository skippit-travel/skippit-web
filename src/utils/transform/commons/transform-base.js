import { transformLocation } from 'utils/transform/commons/transform-location';

export function transformBase(base) {
  return {
    latitude: base.latitude,
    longitude: base.longitude,
    location: transformLocation(base.location),
  };
}