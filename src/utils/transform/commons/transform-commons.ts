import type { Translate } from 'i18n/use-i18n';
import { QualificationType } from 'utils/vars/commons/qualification-type';
import type * as Api from 'utils/shapes/api-types';

export type ApiCommons = Api.CommonsDto;

export default function transformCommons(commons: ApiCommons, t: Translate) {
  return {
    tags: commons.tags.map(tag => ({ value: tag.id, label: t(tag.title) })),
    countries: commons.countries.map(country => ({ value: country.id, label: country.name })),
    languages: commons.languages.map(lang => ({ value: lang.id, label: t(lang.code) })),
    licences: commons.qualifications.filter(q => q.type === QualificationType.LICENCE),
    generics: commons.qualifications.filter(q => q.type === QualificationType.GENERIC),
  };
}
