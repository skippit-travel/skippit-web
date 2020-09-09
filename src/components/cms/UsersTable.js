import React, { useState, useEffect } from 'react';
import ReactTable from 'react-table-6';
import { ajaxService, Backend } from 'actions';

import 'react-table-6/react-table.css';

const UsersTable = () => {
	const [users, setUsers] = useState([]);
	useEffect(() => {
		async function getData() {
			const res = await ajaxService.get(Backend.USERS);
			setUsers(res);
		}
		getData();
	}, []);

	const columns = [
		{
			Header: 'ID',
			accessor: 'id'
		},
		{
			Header: 'First Name',
			accessor: 'firstName'
		},
		{
			Header: 'Last Name',
			accessor: 'lastName'
		},
		{
			Header: 'Email',
			accessor: 'email'
		},
		{
			id: 'roles',
			Header: 'Roles',
			accessor: user => `${(user.roles && user.roles.map(role => role.descr).join(', ')) || ''}`
		}
	];

	return (
		<ReactTable
			data={users}
			columns={columns}
		/>
	);
};

export default UsersTable;