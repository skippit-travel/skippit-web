import { useMemo, useState, useEffect, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import { format } from 'utils/date';
import AccountType from 'utils/vars/commons/AccountType';
import LicenceType from 'utils/vars/commons/LicenceType';

export default function useSearch() {
  const { t } = useI18n();
  const router = useRouter();
  const { from, to, location, licenceType, languages } = router.query;
  const [locationOptions, setLocations] = useState([]);
  const [languageOptions, setLanguages] = useState([]);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS_AREAS)
      .then(res => setLocations(res.data.map(loc => ({
        label: t(loc.code),
        value: loc.code,
      }))));
    // ajaxService.get(Backend.COMMONS_AREA_GROUPS)
    //   .then(res => setLocations(res.data.map(loc => ({
    //     label: t(loc.code),
    //     value: loc.code,
    //   }))));
    ajaxService.get(Backend.COMMONS_LANGUAGES)
      .then(res => setLanguages(res.data.map(lang => ({
        label: lang.description,
        value: lang.code,
      }))));
  }, [t]);

  const options = useMemo(() => ({
    locations: locationOptions,
    languages: languageOptions,
    accountTypes: Object.values(AccountType)
      .map(type => ({
        label: t(type),
        value: type,
      })),
    licenceTypes: Object.values(LicenceType)
      .map(type => ({
        label: t(type),
        value: type,
      })),
  }), [locationOptions, languageOptions, t]);

  const filters = useMemo(() => ({
    types: [AccountType.SKIPPER],
    from,
    to,
    location,
    licenceType,
    languages: languages && (Array.isArray(languages) ? languages : [languages]),
  }), [from, to, location, licenceType, languages]);

  const onSearch = useCallback(searchFilters => {
    const query = {};
    if (searchFilters.from) query.from = format(searchFilters.from, 'yyyy-MM-dd', { awareOfUnicodeTokens: true });
    if (searchFilters.to) query.to = format(searchFilters.to, 'yyyy-MM-dd', { awareOfUnicodeTokens: true });
    if (searchFilters.location) query.location = searchFilters.location;
    if (searchFilters.licenceType) query.licenceType = searchFilters.licenceType;
    if (searchFilters.languages) query.languages = searchFilters.languages;
    router.push({ pathname: '/search', query });
  }, [router]);

  return {
    options,
    filters,
    onSearch,
  };
}
