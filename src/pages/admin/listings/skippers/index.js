import useSWR from 'swr';
import { Permission, withAuth } from 'auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/LayoutCms';
import SkippersTable from 'components/cms/listings/SkippersTable';

const AdminListingsSkippersPage = () => {
  const { data: profiles = [], mutate } = useSWR(paths.adminListingsSkippers);

  async function onStatus(id, status) {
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
