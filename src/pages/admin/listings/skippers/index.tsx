import useSWR from 'swr';
import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import Status from 'utils/vars/commons/Status';
import LayoutCms from 'components/layout/cms/LayoutCms';
import SkippersTable, { SkipperRow } from 'components/cms/listings/SkippersTable';

const AdminListingsSkippersPage = () => {
  const { data: profiles = [], mutate } = useSWR<SkipperRow[]>(paths.adminListingsSkippers);

  async function onStatus(id: number, status: Status) {
    await api.put(paths.adminListingsSkippers, null, { params: { id, status } });
    await mutate();
  }

  return (
    <LayoutCms>
      <SkippersTable profiles={profiles} onStatus={onStatus} />
    </LayoutCms>
  );
};

export default withAuth(AdminListingsSkippersPage, [Permission.ADMIN]);
