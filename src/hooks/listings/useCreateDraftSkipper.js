import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import api, { paths } from 'actions/api';

export default function useCreateDraftSkipper() {
  const router = useRouter();
  return async () => {
    const res = await api.post(paths.businessSkippers);
    await router.push(ROUTES.LISTING_CREW_FIRST_STEP(res.data.id));
  };
}