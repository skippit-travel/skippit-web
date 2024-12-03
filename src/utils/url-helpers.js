import qs from 'query-string';
import ROUTES from 'utils/vars/routes';

export function getSkipperHref(id, from, to) {
  if (from && to) {
    return `${ROUTES.PROFILES}/${id}?${qs.stringify({ from, to })}`;
  }
  return `${ROUTES.PROFILES}/${id}`;
}

export function getYachtHref(id, from, to) {
  if (from && to) {
    return `${ROUTES.YACHTS}/${id}?${qs.stringify({ from, to })}`;
  }
  return `${ROUTES.YACHTS}/${id}`;
}
