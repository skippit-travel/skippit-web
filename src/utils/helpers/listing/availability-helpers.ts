import type { ParsedUrlQuery } from 'querystring';
import ROUTES from 'utils/vars/routes';
import Status from 'utils/vars/commons/status';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { getSkipperEditUrl } from 'utils/helpers/listing/crew-helpers';

export function getAvailabilityHrefGenerator(param: string, query: ParsedUrlQuery) {
  const id = String(query.id);
  return {
    listings: async () => ROUTES.BUSINESS_LISTINGS,
    id: async () => {
      const res = await api.get<Status>(paths.businessSkipperStatus(id));
      return getSkipperEditUrl(id, res.data);
    },
  }[param];
}

export function getAvailabilityTextGenerator(param: string, query: ParsedUrlQuery) {
  return {
    id: async () => {
      const res = await api.get<string>(paths.businessSkipperName(String(query.id)));
      return res.data;
    },
  }[param];
}

export function getAvailabilityDefaultTextGenerator(paths: string[]) {
  return `crumb.${paths.filter(path => isNaN(parseInt(path))).join('.')}`;
}

