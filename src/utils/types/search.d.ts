import Option from 'utils/types/option';

export type SearchFilters = {
  sort?: string | string[];
  from?: string | string[];
  to?: string | string[];
  types?: string[];
  locations?: string | string[];
  licenceTypes?: string | string[];
  languages?: string | string[];
  priceFrom?: string | string[];
  priceTo?: string | string[];
};

export type SearchFormValues = {
  sort?: string | string[];
  from?: Date | null;
  to?: Date | null;
  locations?: string | string[] | null;
  licenceTypes?: string | string[] | null;
  languages?: string | string[];
  accountTypes?: string[];
  price?: (number | string | string[])[];
};

export type SearchOptions = {
  locations: Option[];
  languages: Option[];
  sortBy: Option[];
  accountTypes: Option[];
  licenceTypes: Option[];
};
