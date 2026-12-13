import { useSWRConfig } from 'swr';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { trackLoading } from 'components/general/loading/loading-store';
import { useNotification } from 'components/general/notification';

export default function useNausysDeleteAvailabilities() {
  const { mutate } = useSWRConfig();
  const { notifyError } = useNotification();
  return async () => {
    try {
      await trackLoading(api.del(paths.adminNausysAvailabilities));
    } catch {
      notifyError('admin.connections.failed');
    }
    await mutate(key => String(Array.isArray(key) ? key[0] : key).startsWith(`${paths.adminConnections}/`));
  };
}
