import useSWR from 'swr';
import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import { paths } from 'actions/paths';
import UsersTable, { UserRow } from 'components/cms/UsersTable';
import LayoutCms from 'components/layout/cms/LayoutCms';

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
