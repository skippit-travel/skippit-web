import Status from 'utils/vars/commons/Status';
import { TRANSLATION_EMPTY } from 'utils/shapes/general/TranslationDef';
import { LocationMappingDef } from 'utils/shapes/commons/LocationShapes';

export const EMPTY_NAUSYS_LOCATION_MAPPING: LocationMappingDef = {
  externalLocationId: '',
  source: "NAUSYS"
}

export function getEmptyCountry() {
  return {
    id: '',
    name: '',
    status: Status.ACTIVE,
    nameTranslations: TRANSLATION_EMPTY,
    // nausysRegionMapping: {
    //   externalCountryId: '',
    //   source: "NAUSYS"
    // }
  }
}

export function getEmptyRegion() {
  return {
    id: '',
    name: '',
    status: Status.ACTIVE,
    nameTranslations: TRANSLATION_EMPTY,
    country: {
      id: '',
      name: '',
    },
    // nausysRegionMapping: {
    //   externalRegionId: '',
    //   source: "NAUSYS"
    // }
  }
}

export function getEmptyLocation() {
  return {
    id: '',
    name: '',
    status: Status.ACTIVE,
    nameTranslations: TRANSLATION_EMPTY,
    region: {
      id: '',
      name: '',
      country: {
        id: '',
        name: '',
      }
    },
    nausysLocationMapping: EMPTY_NAUSYS_LOCATION_MAPPING
  };
}
