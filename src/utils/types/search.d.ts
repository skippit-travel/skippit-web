import Option from 'utils/types/option';

export type SearchFilters = {
  sort?: string | string[];
  from?: string | string[];
  to?: string | string[];
  types?: string[];
  place?: string;
  licenceTypes?: string | string[];
  languages?: string | string[];
  priceFrom?: string | string[];
  priceTo?: string | string[];
};

export type SearchFormValues = {
  sort?: string | string[];
  from?: Date | null;
  to?: Date | null;
  place?: string | null;
  licenceTypes?: string | string[] | null;
  languages?: string | string[];
  accountTypes?: string[];
  price?: (number | string | string[])[];
};

export type SearchOptions = {
  languages: Option[];
  sortBy: Option[];
  accountTypes: Option[];
  licenceTypes: Option[];
};
