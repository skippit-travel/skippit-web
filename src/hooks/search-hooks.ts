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
import type * as Api from 'utils/shapes/api-types';
import { isDatedSearch } from 'utils/helpers/search-helpers';

const asList = (value?: string | string[]) => (value === undefined ? undefined : Array.isArray(value) ? value : [value]);
const asText = (value?: string | string[]) => (typeof value === 'string' && value ? value : undefined);
export const asCount = (value?: string | string[]) => (typeof value === 'string' && /^[1-9]\d*$/.test(value) ? value : undefined);

export function parseSearchFilters(query: ParsedUrlQuery, product: Product): SearchFilters {
  const dated = isDatedSearch(asText(query.from), asText(query.to));
  const shared = {
    sort: query.sort,
    from: dated ? asText(query.from) : undefined,
    to: dated ? asText(query.to) : undefined,
    place: asText(query.place),
    priceFrom: query.priceFrom,
    priceTo: query.priceTo,
  };
  if (product === Product.YACHT)
    return { ...shared, guests: asCount(query.guests), categories: asList(query.categories)?.filter(category => /^\d+$/.test(category)) };
  return { ...shared, types: [AccountType.SKIPPER], licenceTypes: asList(query.licenceTypes), languages: asList(query.languages) };
}

export function useSearchFilters(product: Product) {
  return parseSearchFilters(useRouter().query, product);
}

export function useSearchOptions(product?: Product): SearchOptions {
  const { t, locale } = useI18n();
  const { data: languages = [] } = useSWR<Api.LanguageResponse[]>(paths.commonsLanguages);
  const { data: categories = [] } = useSWR<Api.YachtCategoryResponse[]>(
    product === Product.SKIPPER ? null : [paths.yachtCategories, { locale }]
  );

  return {
    languages: languages.map(language => ({ label: t(language.code, { _: language.description ?? '' }), value: language.code })),
    sortBy: Object.values(SortBy).map(sortBy => ({
      label: t(sortBy),
      value: sortBy,
    })),
    licenceTypes: Object.values(LicenceType).map(type => ({
      label: t(type),
      value: type,
    })),
    categories: categories.map(category => ({ label: category.name, value: String(category.id) })),
  };
}

export function useSearch(product: Product) {
  const router = useRouter();
  return (searchFilters: SearchFormValues) => {
    const query: ParsedUrlQueryInput = {};
    if (searchFilters.sort) query.sort = searchFilters.sort;
    if (searchFilters.from && searchFilters.to) {
      query.from = formatDateOnly(searchFilters.from);
      query.to = formatDateOnly(searchFilters.to);
    }
    if (searchFilters.place) query.place = searchFilters.place;
    if (product === Product.YACHT) {
      if (searchFilters.guests) query.guests = searchFilters.guests;
      if (searchFilters.categories?.length) query.categories = searchFilters.categories;
    } else {
      if (searchFilters.licenceTypes?.length) query.licenceTypes = searchFilters.licenceTypes;
      if (searchFilters.languages?.length) query.languages = searchFilters.languages;
    }
    const [priceFrom, priceTo] = searchFilters.price ?? [];
    if (priceFrom !== undefined && priceFrom !== '') query.priceFrom = priceFrom;
    if (priceTo !== undefined && priceTo !== '') query.priceTo = priceTo;
    router.push({ pathname: ROUTES.SEARCH_BY_PRODUCT(product), query });
  };
}
