import { useState } from 'react';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { refreshToken } from 'auth/auth-store';
import ROUTES from 'utils/vars/routes';
import useApiAction from 'hooks/listings/use-api-action';
import type * as Api from 'utils/shapes/api-types';

export default function useCreateDraftYacht() {
  const router = useRouter();
  const run = useApiAction();
  const [creating, setCreating] = useState(false);
  return async () => {
    if (creating) return;
    setCreating(true);
    try {
      const result = await run(api.post<Api.ListingRefResponse>(paths.ownerYachts));
      if (result.ok) {
        await refreshToken();
        await router.push(ROUTES.BUSINESS_LISTINGS_YACHT(result.data.id));
      }
    } finally {
      setCreating(false);
    }
  };
}
