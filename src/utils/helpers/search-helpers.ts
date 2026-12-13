import type { SearchFilters } from 'utils/types/search';

const toCents = (value?: string | string[]) => (value && !Array.isArray(value) && value !== '' ? Math.round(Number(value) * 100) : undefined);

export function formatSearchFilters(searchFilters: SearchFilters) {
  return {
    ...searchFilters,
    priceFrom: toCents(searchFilters.priceFrom),
    priceTo: toCents(searchFilters.priceTo),
  };
}

export const isDatedSearch = (from?: unknown, to?: unknown) => !!from && !!to;
