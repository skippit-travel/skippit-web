import ROUTES from 'utils/vars/routes';
import Status from 'utils/vars/commons/Status';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { getSkipperListingUrl } from 'utils/helpers/listing/crew-helpers';

export function getAvailabilityHrefGenerator(param: string, query: any) {
  return {
    listings: async () => ROUTES.BUSINESS_LISTINGS,
    id: async () => {
      const res = await api.get(paths.businessSkipperStatus(query.id));
      return res.data === Status.DRAFT ? getSkipperListingUrl(query.id) : ROUTES.BUSINESS_LISTINGS_SKIPPERS(query.id);
    },
  }[param];
}

export function getAvailabilityTextGenerator(param: string, query: any): any {
  return {
    id: async () => {
      const res = await api.get(paths.businessSkipperName(query.id));
      return res.data;
    },
  }[param];
}

export function getAvailabilityDefaultTextGenerator(paths: any[]) {
  return `crumb.${paths.filter(path => isNaN(parseInt(path))).join('.')}`;
}
