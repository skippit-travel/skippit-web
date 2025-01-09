import qs from 'query-string';
import ROUTES from 'utils/vars/routes';

type SkipperHrefParams = {
  from?: string;
  to?: string;
  guests?: string;
};

export function getSkipperHref(id: number, params?: SkipperHrefParams): string {
  if (params) {
    const skipperParams = {
      from: params.from,
      to: params.to,
      guests: params.guests ?? 1,
    };
    return `${ROUTES.PROFILES}/${id}?${qs.stringify(skipperParams)}`;
  }
  return `${ROUTES.PROFILES}/${id}`;
}

type YachtHrefParams = {
  from?: string;
  to?: string;
  destination?: string;
  guests?: string;
};

export function getYachtHref(id: number, params?: YachtHrefParams): string {
  if (params) {
    const yachtParams = {
      from: params.from,
      to: params.to,
      destination: params.destination,
      guests: params.guests ?? 1,
    };
    return `${ROUTES.YACHTS}/${id}?${qs.stringify(yachtParams)}`;
  }
  return `${ROUTES.YACHTS}/${id}`;
}
