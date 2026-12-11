import type { Language } from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';

export function localizedPath(path: string, language: Language) {
  if (language === 'en') return path;
  return path === ROUTES.HOME ? `/${language}` : `/${language}${path}`;
}

export function toSearchParams(params: Record<string, unknown>) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    (Array.isArray(value) ? value : [value]).forEach(item => {
      if (item !== undefined && item !== null) searchParams.append(key, String(item));
    });
  });
  return searchParams;
}

type SkipperHrefParams = {
  from?: string;
  to?: string;
  departure?: string;
  guests?: string;
};

export function getSkipperHref(id: number, params?: SkipperHrefParams): string {
  if (params) {
    const skipperParams = {
      from: params.from,
      to: params.to,
      departure: params.departure,
      guests: params.guests ?? 1,
    };
    return `${ROUTES.PROFILES}/${id}?${toSearchParams(skipperParams)}`;
  }
  return `${ROUTES.PROFILES}/${id}`;
}

type YachtHrefParams = {
  from?: string;
  to?: string;
  guests?: string;
};

export function getYachtHref(id: number, params?: YachtHrefParams): string {
  if (params) {
    const yachtParams = {
      from: params.from,
      to: params.to,
      guests: params.guests ?? 1,
    };
    return `${ROUTES.YACHTS}/${id}?${toSearchParams(yachtParams)}`;
  }
  return `${ROUTES.YACHTS}/${id}`;
}
