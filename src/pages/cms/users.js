import React, { useState, useEffect } from 'react';
import { Permission, withAuth } from 'auth';
import { ajaxService, Backend } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import UsersTable from 'components/cms/UsersTable';

const UsersPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    ajaxService.get(Backend.USERS)
      .then(res => setUsers(res.data));
  }, []);

  return (
    <LayoutCms>
      <UsersTable
        users={users}
      />
    </LayoutCms>
  );
};

export default withAuth(UsersPage, [Permission.ADMIN_AUTHORITY]);
