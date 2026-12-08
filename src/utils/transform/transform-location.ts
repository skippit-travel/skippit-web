import { LocationDef } from 'utils/shapes/commons/location-shapes';
import { EMPTY_NAUSYS_LOCATION_MAPPING } from 'utils/helpers/location-helpers';

export function transformLocation(location: LocationDef): LocationDef {
  return {
    ...location,
    nausysLocationMapping: location.nausysLocationMapping
      ? location.nausysLocationMapping
      : EMPTY_NAUSYS_LOCATION_MAPPING
  };
}