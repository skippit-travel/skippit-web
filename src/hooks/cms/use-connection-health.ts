import useSWR, { useSWRConfig } from 'swr';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { trackLoading } from 'components/general/loading/loading-store';
import { useNotification } from 'components/general/notification';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import useI18n from 'i18n/use-i18n';
import type * as Api from 'utils/shapes/api-types';

export default function useConnectionHealth(connection: Api.AdminConnectionResponse) {
  const { t } = useI18n();
  const { notifyError } = useNotification();
  const { id } = connection;
  const { mutate } = useSWRConfig();
  const { data: health } = useSWR<Api.ConnectionHealthResponse>(paths.adminConnectionHealth(id));

  const run = (send: () => Promise<unknown>) => async () => {
    try {
      await trackLoading(send());
    } catch {
      notifyError('admin.connections.failed');
    }
    await mutate(key => String(Array.isArray(key) ? key[0] : key).startsWith(`${paths.adminConnections}/${id}/`));
  };

  const importAs = (mode: Api.ImportMode) => run(() => api.post(paths.adminConnectionImports(id), {
    mode,
    manager: connection.owner ? 'OWNER' : 'SKIPPIT',
    owner: connection.owner,
  }));

  return {
    health,
    importOnce: importAs('ONCE'),
    sync: importAs('SYNC'),
    readOccupancy: run(() => api.post(paths.adminConnectionOccupancy(id))),
    reprocess: run(() => api.post(paths.adminConnectionReprocess(id))),
    retryScope: (scopeId: number) => run(() => api.post(paths.adminConnectionScopeRetry(id, scopeId)))(),
    acceptLoss: (scopeId: number) => showConfirmationModal({ message: t('admin.connections.acceptLoss.confirm') }).then(
      run(() => api.post(paths.adminConnectionScopeAcceptLoss(id, scopeId))),
      () => undefined
    ),
  };
}
