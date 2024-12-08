export const PRICE_FROM_DEFAULT = 0;
export const PRICE_TO_DEFAULT = 1000;
export const DEFAULT_SEARCH_OPTIONS = {
  priceFromDefault: PRICE_FROM_DEFAULT,
  priceToDefault: PRICE_TO_DEFAULT
};

export function formatSearchFilters(searchFilters) {
  return {
    ...searchFilters,
    priceFrom: searchFilters.priceFrom ? searchFilters.priceFrom * 100 : undefined,
    priceTo: searchFilters.priceTo ? searchFilters.priceTo * 100 : undefined,
  };
}