import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';

export default function useCreateDraftSkipper() {
  const router = useRouter();
  return async () => {
    const res = await api.post<{ id: number }>(paths.businessSkippers);
    await router.push(ROUTES.LISTING_CREW_FIRST_STEP(res.data.id));
  };
}
