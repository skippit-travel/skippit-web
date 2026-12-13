import useSWR from 'swr';
import { Trash2 } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/layout-cms';
import ConnectionHealth from 'components/cms/connection-health';
import useNausysDeleteAvailabilities from 'hooks/cms/use-nausys-delete-availabilities';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import { secondaryButtonClass } from 'components/general/button/button-class';
import type * as Api from 'utils/shapes/api-types';

const NO_CONNECTIONS: Api.AdminConnectionResponse[] = [];

const CmsDashboard = () => {
  const { t } = useI18n();
  const deleteAvailabilities = useNausysDeleteAvailabilities();
  const { data: connections = NO_CONNECTIONS } = useSWR<Api.AdminConnectionResponse[]>(paths.adminConnections);
  const onDeleteAvailabilities = () => showConfirmationModal({ message: t('admin.dashboard.deleteAvailabilities.confirm') })
    .then(deleteAvailabilities, () => {});

  return (
    <LayoutCms title={t('admin.nav.dashboard')}>
      <div className="flex flex-col gap-4">
        {connections.map(connection => (
          <ConnectionHealth
            key={connection.id}
            connection={connection}
            extraActions={connection.provider === 'NAUSYS' && (
              <button type="button" onClick={onDeleteAvailabilities} className={`${secondaryButtonClass} text-danger hover:bg-danger-tint`}>
                <Trash2 className="size-4" aria-hidden />
                {t('admin.dashboard.deleteAvailabilities')}
              </button>
            )}
          />
        ))}
      </div>
    </LayoutCms>
  );
};

export default withAuth(CmsDashboard, [Permission.ADMIN]);
