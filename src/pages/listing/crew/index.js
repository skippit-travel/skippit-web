import { useEffect } from 'react';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';

const BusinessProfileListingPage = () => {
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const res = await ajaxService.post(Backend.BUSINESS_LISTINGS_SKIPPERS);
      await router.replace(ROUTES.LISTING_CREW_PERSONAL(res.data.id));
    })();
  }, [router]);

  return null;
};

export default BusinessProfileListingPage;
