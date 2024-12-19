import CmsTable from 'components/cms/table/CmsTable';
import 'react-table-6/react-table.css';

type Props = {
  users: any[];
};

const UsersTable = ({ users }: Props) => {
  const columns = [
    {
      Header: 'ID',
      accessor: 'id',
    },
    {
      Header: 'First Name',
      accessor: 'firstName',
    },
    {
      Header: 'Last Name',
      accessor: 'lastName',
    },
    {
      Header: 'Email',
      accessor: 'email',
    },
    {
      id: 'roles',
      Header: 'Roles',
      accessor: (user: any) => `${(user.roles && user.roles.map((role: any) => role.description).join(', ')) || ''}`,
    },
  ];
  return (
    <CmsTable
      data={users}
      columns={columns}
    />
  );
};

export default UsersTable;
