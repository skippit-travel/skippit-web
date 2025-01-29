import { QualificationType } from 'utils/vars/commons/QualificationType';

export default function transformCommons(commons, t) {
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
