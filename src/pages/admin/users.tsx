import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import UsersTable, { UserRow } from 'components/cms/users-table';
import LayoutCms from 'components/layout/cms/layout-cms';

const NO_USERS: UserRow[] = [];

const UsersPage = () => {
  const { t } = useI18n();
  const { data: users = NO_USERS } = useSWR<UserRow[]>(paths.users);
  return (
    <LayoutCms title={t('admin.nav.users')}>
      <UsersTable users={users} />
    </LayoutCms>
  );
};

export default withAuth(UsersPage, [Permission.ADMIN]);
