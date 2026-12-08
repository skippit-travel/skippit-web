import useSWR from 'swr';
import { useAuthenticated } from 'auth/auth-store';
import { paths } from 'actions/paths';
import { MeInfoDef } from 'utils/shapes/MeInfoShape';

export default function useSkipperMeInfo(skipperId?: string | string[]) {
  const { isAuthenticated } = useAuthenticated();
  const { data } = useSWR<MeInfoDef>(isAuthenticated && typeof skipperId === 'string' ? paths.productCrewMeInfo(skipperId) : null);
  return data;
}
