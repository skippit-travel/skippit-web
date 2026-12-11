import useI18n from 'i18n/use-i18n';
import DataTable, { createColumns } from 'components/cms/table/data-table';
import type * as Api from 'utils/shapes/api-types';

export type UserRow = Api.UserResponse;

const UsersTable = ({ users }: { users: UserRow[] }) => {
  const { t } = useI18n();
  const column = createColumns<UserRow>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('firstName', { header: t('admin.field.firstName') }),
    column.accessor('lastName', { header: t('admin.field.lastName') }),
    column.accessor('email', { header: t('admin.field.email') }),
    column.accessor(row => row.roles?.map(role => role.description).join(', ') ?? '', { id: 'roles', header: t('admin.field.roles') }),
  ]);
  return <DataTable rows={users} columns={columns} />;
};

export default UsersTable;
