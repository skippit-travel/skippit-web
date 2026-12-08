import useSWR from 'swr';
import { Permission, withAuth } from 'auth';
import { paths } from 'actions/paths';
import UsersTable from 'components/cms/UsersTable';
import LayoutCms from 'components/layout/cms/LayoutCms';

const UsersPage = () => {
  const { data: users = [] } = useSWR(paths.users);

  return (
    <LayoutCms>
      <UsersTable
        users={users}
      />
    </LayoutCms>
  );
};

export default withAuth(UsersPage, [Permission.ADMIN]);
