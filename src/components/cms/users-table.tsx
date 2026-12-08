import { GridColDef } from '@mui/x-data-grid';
import DataTable from 'components/cms/table/data-table';

export type UserRow = { id: number; firstName: string; lastName: string; email: string; roles?: { description: string }[] };

const columns: GridColDef<UserRow>[] = [
  { field: 'id', headerName: 'ID', flex: 1 },
  { field: 'firstName', headerName: 'First Name', flex: 1 },
  { field: 'lastName', headerName: 'Last Name', flex: 1 },
  { field: 'email', headerName: 'Email', flex: 1 },
  { field: 'roles', headerName: 'Roles', flex: 1, valueGetter: (value: UserRow['roles']) => value?.map(role => role.description).join(', ') ?? '' },
];

const UsersTable = ({ users }: { users: UserRow[] }) => <DataTable rows={users} columns={columns} />;

export default UsersTable;
