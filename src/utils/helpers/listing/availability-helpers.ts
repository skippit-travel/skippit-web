import ROUTES from 'utils/vars/routes';
import Status from 'utils/vars/commons/Status';
import { Backend, ajaxService } from 'actions';
import { getSkipperListingUrl } from 'utils/helpers/listing/crew-helpers';

export function getAvailabilityHrefGenerator(param: string, query: any) {
  return {
    listings: async () => ROUTES.BUSINESS_LISTINGS,
    id: async () => {
      const res = await ajaxService.get(Backend.BUSINESS_LISTINGS_SKIPPERS_STATUS(query.id));
      return res.data === Status.DRAFT ? getSkipperListingUrl(query.id) : ROUTES.BUSINESS_LISTINGS_SKIPPERS(query.id);
    },
  }[param];
}

export function getAvailabilityTextGenerator(param: string, query: any): any {
  return {
    id: async () => {
      const res = await ajaxService.get(Backend.BUSINESS_LISTINGS_SKIPPERS_NAME(query.id));
      return res.data;
    },
  }[param];
}

export function getAvailabilityDefaultTextGenerator(paths: any[]) {
  return `crumb.${paths.filter(path => isNaN(parseInt(path))).join('.')}`;
}
