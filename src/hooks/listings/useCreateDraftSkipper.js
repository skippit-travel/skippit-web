import { useCallback } from 'react';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';

export default function useCreateDraftSkipper() {
  const router = useRouter();
  return useCallback(async () => {
      const res = await ajaxService.post(Backend.BUSINESS_LISTINGS_SKIPPERS);
      await router.push(ROUTES.LISTING_CREW_FIRST_STEP(res.data.id));
  }, [router]);
}