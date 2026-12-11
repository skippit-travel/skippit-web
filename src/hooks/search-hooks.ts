import useI18n from 'i18n/use-i18n';
import { formatDateOnly } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { ParsedUrlQuery } from 'querystring';
import Product from 'utils/vars/product';
import SortBy from 'utils/vars/commons/sort-by';
import useSWR from 'swr';
import { paths } from 'actions/paths';
import AccountType from 'utils/vars/commons/account-type';
import LicenceType from 'utils/vars/commons/licence-type';
import { SearchFilters, SearchFormValues, SearchOptions } from 'utils/types/search';
import type { ParsedUrlQueryInput } from 'querystring';
import { DEFAULT_SEARCH_OPTIONS } from 'utils/helpers/search-helpers';
import type * as Api from 'utils/shapes/api-types';

export function parseSearchFilters({ sort, from, to, locations, licenceTypes, languages, priceFrom, priceTo }: ParsedUrlQuery): SearchFilters {
  return {
    sort,
    from,
    to,
    types: [AccountType.SKIPPER],
    locations: locations && (Array.isArray(locations) ? locations : [locations]),
    licenceTypes: licenceTypes && (Array.isArray(licenceTypes) ? licenceTypes : [licenceTypes]),
    languages: languages && (Array.isArray(languages) ? languages : [languages]),
    priceFrom,
    priceTo,
  };
}

export function useSearchFilters() {
  return parseSearchFilters(useRouter().query);
}

export function useSearchOptions(): SearchOptions {
  const { t, locale } = useI18n();
  const { data: locations = [] } = useSWR<Api.LocationTeaserResponse[]>([paths.commonsLocations, { locale }]);
  const { data: languages = [] } = useSWR<Api.LanguageResponse[]>(paths.commonsLanguages);

  return {
    locations: locations.map(location => ({ label: location.name, value: location.code ?? '' })),
    languages: languages.map(language => ({ label: t(language.code, { _: language.description ?? '' }), value: language.code })),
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
  };
}

export function useSearch(product: Product, { priceFromDefault, priceToDefault } = DEFAULT_SEARCH_OPTIONS) {
  const router = useRouter();
  return (searchFilters: SearchFormValues) => {
    const query: ParsedUrlQueryInput = {};
    if (searchFilters.sort) query.sort = searchFilters.sort;
    if (searchFilters.from) query.from = formatDateOnly(searchFilters.from);
    if (searchFilters.to) query.to = formatDateOnly(searchFilters.to);
    if (searchFilters.locations) query.locations = searchFilters.locations;
    if (searchFilters.licenceTypes) query.licenceTypes = searchFilters.licenceTypes;
    if (searchFilters.languages) query.languages = searchFilters.languages;
    if (searchFilters.accountTypes) query.accountTypes = searchFilters.accountTypes;
    const [priceFrom, priceTo] = (searchFilters.price ?? []).map(Number);
    if (priceFrom > priceFromDefault) query.priceFrom = priceFrom;
    if (priceTo < priceToDefault) query.priceTo = priceTo;
    router.push({ pathname: ROUTES.SEARCH_BY_PRODUCT(product), query });
  };
}
