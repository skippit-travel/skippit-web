import { transformLocation } from 'utils/transform/commons/transform-location';

export function transformBase(base) {
  return {
    latitude: base.lat,
    longitude: base.lon,
    location: transformLocation(base.location),
  };
}