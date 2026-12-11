import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import type * as Api from 'utils/shapes/api-types';

export default function useCreateDraftSkipper() {
  const router = useRouter();
  return async () => {
    const res = await api.post<Api.SkipperListingRefResponse>(paths.businessSkippers);
    await router.push(ROUTES.LISTING_CREW_FIRST_STEP(res.data.id));
  };
}
