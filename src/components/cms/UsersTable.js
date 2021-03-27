import PropTypes from 'prop-types';
import CmsTable from 'components/cms/table/CmsTable';
import 'react-table-6/react-table.css';

const UsersTable = ({ users }) => {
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
      accessor: user => `${(user.roles && user.roles.map(role => role.description).join(', ')) || ''}`,
    },
  ];
  return (
    <CmsTable
      data={users}
      columns={columns}
    />
  );
};

UsersTable.propTypes = {
  users: PropTypes.array.isRequired,
};

export default UsersTable;
