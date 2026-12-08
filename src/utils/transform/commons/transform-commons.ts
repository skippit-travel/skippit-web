import type { Translate } from 'i18n/use-i18n';
import type TagDef from 'utils/shapes/commons/tag-def';
import type LanguageDef from 'utils/shapes/commons/language-def';
import type AreaGroupDef from 'utils/shapes/commons/area-group-def';
import type QualificationDef from 'utils/shapes/commons/qualification-def';
import type { CountryDef, RegionDef } from 'utils/shapes/commons/location-shapes';
import { QualificationType } from 'utils/vars/commons/qualification-type';

export type ApiCommons = {
  tags: TagDef[];
  countries: CountryDef[];
  regions: RegionDef[];
  languages: LanguageDef[];
  areaGroups: AreaGroupDef[];
  qualifications: QualificationDef[];
};

export default function transformCommons(commons: ApiCommons, t: Translate) {
  return {
    tags: commons.tags.map(tag => ({ value: tag.id, label: t(tag.title) })),
    countries: commons.countries.map(country => ({ value: country.id, label: country.name })),
    regions: commons.regions.map(region => ({ value: region.id, label: region.name })),
    languages: commons.languages.map(lang => ({ value: lang.id, label: t(lang.code) })),
    areaGroups: commons.areaGroups.map(ag => ({ value: ag.id, label: t(ag.code) })),
    licences: commons.qualifications.filter(q => q.type === QualificationType.LICENCE),
    generics: commons.qualifications.filter(q => q.type === QualificationType.GENERIC),
  };
}
