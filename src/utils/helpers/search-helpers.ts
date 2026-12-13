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

export const isDay = (value?: unknown): value is string =>
  typeof value === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value)) &&
  new Date(value).toISOString().slice(0, 10) === value;

export const isDayRange = (from?: unknown, to?: unknown) => isDay(from) && isDay(to) && from <= to;
