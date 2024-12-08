import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import AccountType from 'utils/vars/commons/AccountType';
import LicenceType from 'utils/vars/commons/LicenceType';
import { DEFAULT_SEARCH_OPTIONS } from 'utils/helpers/search-helpers';
import { useMemo, useState, useEffect, useCallback } from 'react';

export function useSearchFilters() {
  const { from, to, locations, licenceTypes, languages, priceFrom, priceTo } = useRouter().query;
  return useMemo(
    () => ({
      from,
      to,
      types: [AccountType.SKIPPER],
      locations: locations && (Array.isArray(locations) ? locations : [locations]),
      licenceTypes: licenceTypes && (Array.isArray(licenceTypes) ? licenceTypes : [licenceTypes]),
      languages: languages && (Array.isArray(languages) ? languages : [languages]),
      priceFrom, priceTo
    }),
    [from, to, locations, licenceTypes, languages, priceFrom, priceTo]
  );
}

export function useSearchOptions() {
  const { t } = useI18n();
  const [locationOptions, setLocations] = useState([]);
  const [languageOptions, setLanguages] = useState([]);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS_AREAS).then(res =>
      setLocations(
        res.data.map(loc => ({
          label: t(loc.code),
          value: loc.code,
        }))
      )
    );
    // ajaxService.get(Backend.COMMONS_AREA_GROUPS)
    //   .then(res => setLocations(res.data.map(loc => ({
    //     label: t(loc.code),
    //     value: loc.code,
    //   }))));
    ajaxService.get(Backend.COMMONS_LANGUAGES).then(res =>
      setLanguages(
        res.data.map(lang => ({
          label: lang.description,
          value: lang.code,
        }))
      )
    );
  }, [t]);

  return useMemo(
    () => ({
      locations: locationOptions,
      languages: languageOptions,
      accountTypes: Object.values(AccountType).map(type => ({
        label: t(type),
        value: type,
      })),
      licenceTypes: Object.values(LicenceType).map(type => ({
        label: t(type),
        value: type,
      })),
    }),
    [locationOptions, languageOptions, t]
  );
}

export function useSearch(product, { priceFromDefault, priceToDefault } = DEFAULT_SEARCH_OPTIONS) {
  const router = useRouter();
  return useCallback(
    searchFilters => {
      const query = {};
      if (searchFilters.from) query.from = format(searchFilters.from, 'yyyy-MM-dd', { awareOfUnicodeTokens: true });
      if (searchFilters.to) query.to = format(searchFilters.to, 'yyyy-MM-dd', { awareOfUnicodeTokens: true });
      if (searchFilters.locations) query.locations = searchFilters.locations;
      if (searchFilters.licenceTypes) query.licenceTypes = searchFilters.licenceTypes;
      if (searchFilters.languages) query.languages = searchFilters.languages;
      if (searchFilters.accountTypes) query.accountTypes = searchFilters.accountTypes;
      if (searchFilters.price?.[0] > priceFromDefault) query.priceFrom = searchFilters.price[0];
      if (searchFilters.price?.[1] < priceToDefault) query.priceTo = searchFilters.price[1];
      router.push({ pathname: ROUTES.SEARCH_BY_PRODUCT(product), query });
    },
    [product, priceFromDefault, priceToDefault, router]
  );
}
