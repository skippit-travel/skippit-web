import useSWR from 'swr';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import UsersTable, { UserRow } from 'components/cms/users-table';
import LayoutCms from 'components/layout/cms/layout-cms';

const UsersPage = () => {
  const { data: users = [] } = useSWR<UserRow[]>(paths.users);

  return (
    <LayoutCms>
      <UsersTable
        users={users}
      />
    </LayoutCms>
  );
};

export default withAuth(UsersPage, [Permission.ADMIN]);
