import type { ParsedUrlQuery } from 'querystring';
import ROUTES from 'utils/vars/routes';
import Status from 'utils/vars/commons/Status';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { getSkipperListingUrl } from 'utils/helpers/listing/crew-helpers';

export function getAvailabilityHrefGenerator(param: string, query: ParsedUrlQuery) {
  const id = String(query.id);
  return {
    listings: async () => ROUTES.BUSINESS_LISTINGS,
    id: async () => {
      const res = await api.get<Status>(paths.businessSkipperStatus(id));
      return res.data === Status.DRAFT ? getSkipperListingUrl(id) : ROUTES.BUSINESS_LISTINGS_SKIPPERS(id);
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

