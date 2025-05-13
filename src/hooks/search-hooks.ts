import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import Option from 'utils/types/option';
import Product from 'utils/vars/Product';
import SortBy from 'utils/vars/commons/SortBy';
import { Backend, ajaxService } from 'actions';
import AccountType from 'utils/vars/commons/AccountType';
import LicenceType from 'utils/vars/commons/LicenceType';
import { SearchFilters, SearchOptions } from 'utils/types/search';
import { DEFAULT_SEARCH_OPTIONS } from 'utils/helpers/search-helpers';
import { useMemo, useState, useEffect, useCallback } from 'react';

export function useSearchFilters(): SearchFilters {
  const { sort, from, to, locations, licenceTypes, languages, priceFrom, priceTo } = useRouter().query;
  return useMemo(
    () => ({
      sort,
      from,
      to,
      types: [AccountType.SKIPPER],
      locations: locations && (Array.isArray(locations) ? locations : [locations]),
      licenceTypes: licenceTypes && (Array.isArray(licenceTypes) ? licenceTypes : [licenceTypes]),
      languages: languages && (Array.isArray(languages) ? languages : [languages]),
      priceFrom,
      priceTo,
    }),
    [sort, from, to, locations, licenceTypes, languages, priceFrom, priceTo]
  );
}

export function useSearchOptions(): SearchOptions {
  const { t } = useI18n();
  const [locationOptions, setLocationOptions] = useState<Option[]>([]);
  const [languageOptions, setLanguageOptions] = useState<Option[]>([]);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS_LOCATIONS).then(res =>
      setLocationOptions(
        res.data.map((loc: any) => ({
          label: loc.name,
          value: loc.code,
        }))
      )
    );
    ajaxService.get(Backend.COMMONS_LANGUAGES).then(res =>
      setLanguageOptions(
        res.data.map((lang: any) => ({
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
      sortBy: Object.values(SortBy).map(sortBy => ({
        label: t(sortBy),
        value: sortBy,
      })),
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

export function useSearch(product: Product, { priceFromDefault, priceToDefault } = DEFAULT_SEARCH_OPTIONS) {
  const router = useRouter();
  return useCallback(
    (searchFilters: any) => {
      const query: any = {};
      if (searchFilters.sort) query.sort = searchFilters.sort;
      if (searchFilters.from) query.from = format(searchFilters.from, 'yyyy-MM-dd');
      if (searchFilters.to) query.to = format(searchFilters.to, 'yyyy-MM-dd');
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
