import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { refreshToken } from 'auth/auth-store';
import ROUTES from 'utils/vars/routes';
import type * as Api from 'utils/shapes/api-types';

export default function useCreateDraftYacht() {
  const router = useRouter();
  return async () => {
    const res = await api.post<Api.ListingRefResponse>(paths.ownerYachts);
    await refreshToken();
    await router.push(ROUTES.BUSINESS_LISTINGS_YACHT(res.data.id));
  };
}
