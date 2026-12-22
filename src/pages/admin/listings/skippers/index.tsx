import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import Status from 'utils/vars/commons/status';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { useNotification } from 'components/general/notification';
import LayoutCms from 'components/layout/cms/layout-cms';
import SkippersTable, { SkipperRow } from 'components/cms/listings/skippers-table';

const NO_PROFILES: SkipperRow[] = [];

const AdminListingsSkippersPage = () => {
  const { t } = useI18n();
  const { notifyError } = useNotification();
  const { data: profiles = NO_PROFILES, mutate } = useSWR<SkipperRow[]>(paths.adminListingsSkippers);

  async function onStatus(id: number, status: Status) {
    try {
      await api.put(paths.adminListingsSkipperStatus(id), null, { params: { status } });
    } catch (error) {
      const isConflict = isAxiosError(error) && error.response?.status === HttpResponseCode.CONFLICT;
      notifyError(isConflict ? 'AdminSkipperListing.approve.conflict' : 'admin.skippers.setStatus.failed');
    }
    await mutate();
  }

  return (
    <LayoutCms title={t('admin.nav.skippers')}>
      <SkippersTable profiles={profiles} onStatus={onStatus} />
    </LayoutCms>
  );
};

export default withAuth(AdminListingsSkippersPage, [Permission.ADMIN]);
