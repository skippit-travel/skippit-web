import api, { paths } from 'actions/api';

export default function useNausysDeleteAvailabilities() {
  return async () => {
    await api.del(paths.adminNausysAvailabilities);
  };
}
