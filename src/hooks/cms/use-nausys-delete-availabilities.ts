import api from 'actions/api';
import { paths } from 'actions/paths';

export default function useNausysDeleteAvailabilities() {
  return async () => {
    await api.del(paths.adminNausysAvailabilities);
  };
}
