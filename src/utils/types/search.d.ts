import Option from 'utils/types/option';

export type SearchFilters = {
  sort?: string | string[];
  from?: string | string[];
  to?: string | string[];
  types?: string[];
  place?: string;
  guests?: string;
  categories?: string[];
  licenceTypes?: string[];
  languages?: string[];
  priceFrom?: string | string[];
  priceTo?: string | string[];
};

export type SearchFormValues = {
  sort?: string | string[];
  from?: Date | null;
  to?: Date | null;
  place?: string | null;
  guests?: number | string;
  categories?: string[];
  licenceTypes?: string | string[] | null;
  languages?: string | string[];
  price?: (number | string | string[])[];
};

export type SearchOptions = {
  languages: Option[];
  sortBy: Option[];
  licenceTypes: Option[];
  categories: Option[];
};
