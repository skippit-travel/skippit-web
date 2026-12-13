import type { SearchFilters } from 'utils/types/search';

const toCents = (value?: string | string[]) => {
  const amount = typeof value === 'string' && value !== '' ? Number(value) : NaN;
  return Number.isFinite(amount) && amount >= 0 ? Math.round(amount * 100) : undefined;
};

export function formatSearchFilters(searchFilters: SearchFilters) {
  return {
    ...searchFilters,
    priceFrom: toCents(searchFilters.priceFrom),
    priceTo: toCents(searchFilters.priceTo),
  };
}

export const isDatedSearch = (from?: unknown, to?: unknown) => !!from && !!to;
