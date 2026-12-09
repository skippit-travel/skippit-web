import Status from 'utils/vars/commons/status';
import { TRANSLATION_EMPTY } from 'utils/shapes/general/translation-def';
import { LocationMappingDef } from 'utils/shapes/commons/location-shapes';

export const EMPTY_NAUSYS_LOCATION_MAPPING: LocationMappingDef = {
  externalLocationId: '',
  source: "NAUSYS"
}

export const LOCATION_STATUSES = [Status.ACTIVE, Status.DISABLED, Status.DELETED];

export const EMPTY_LOCATION = {
  status: Status.ACTIVE,
  nameTranslations: TRANSLATION_EMPTY,
};
