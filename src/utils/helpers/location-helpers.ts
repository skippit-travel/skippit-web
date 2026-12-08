import Status from 'utils/vars/commons/Status';
import TranslationDef, { TRANSLATION_EMPTY } from 'utils/shapes/general/TranslationDef';
import { LocationMappingDef } from 'utils/shapes/commons/LocationShapes';

export const EMPTY_NAUSYS_LOCATION_MAPPING: LocationMappingDef = {
  externalLocationId: '',
  source: "NAUSYS"
}

export const translationsChanged = (next?: TranslationDef, prev?: TranslationDef) =>
  (Object.keys(next ?? {}) as (keyof TranslationDef)[]).some(key => next?.[key] !== prev?.[key]);

export function getEmptyCountry() {
  return {
    id: '',
    name: '',
    status: Status.ACTIVE,
    nameTranslations: TRANSLATION_EMPTY,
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
