import Status from 'utils/vars/commons/status';
import { TRANSLATION_EMPTY } from 'utils/shapes/general/translation-def';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';

export const LOCATION_STATUSES = [Status.ACTIVE, Status.DISABLED, Status.DELETED];

export const PLACE_STATUSES = [Status.ACTIVE, Status.DISABLED];

export const EMPTY_LOCATION = {
  status: Status.ACTIVE,
  nameTranslations: TRANSLATION_EMPTY,
};

export const placeHint = (place: PlaceDef) => place.ancestors.join(', ');

export const placeLabel = (place: PlaceDef) => (place.ancestors.length ? `${place.name}, ${place.ancestors[0]}` : place.name);

export const placeOption = (place: PlaceDef) => ({ value: place.ref, label: place.name, hint: placeHint(place) });
