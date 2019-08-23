import React, { useState, useEffect, useCallback } from 'react';
import ReactTable from 'react-table';
import { ajaxService, Backend } from 'actions';
import { Button } from 'components/general/button';
import TableCellInput from './TableCellInput';

import 'react-table/react-table.css';

const AreaGroupsTable = () => {
	const [areaGroups, setAreaGroups] = useState([]);

	useEffect(() => {
		async function getData() {
			const res = await ajaxService.get(Backend.AREA_GROUPS);
			setAreaGroups(res);
		}
		getData();
	}, []);

	const addRow = useCallback(() => setAreaGroups(state => [{}, ...state]), [setAreaGroups]);
	const onSave = useCallback(() => {
		ajaxService.put(Backend.AREA_GROUPS, areaGroups)
	}, [areaGroups]);

	function renderEditable(cellInfo) {
		return (
			<TableCellInput
				cellInfo={cellInfo}
				data={areaGroups}
				setData={setAreaGroups} />
		);
	}

	const columns = [
		{
			Header: 'ID',
			accessor: 'id'
		},
		{
			Header: 'Code',
			accessor: 'code',
			Cell: renderEditable
		},
		{
			Header: 'Status',
			accessor: 'status',
			Cell: renderEditable
		}
	];

	return (
		<div>
			<div>
				<Button onClick={addRow}>Add Row</Button>
				<Button onClick={onSave}>Save</Button>
			</div>
			<ReactTable
				data={areaGroups}
				columns={columns}
				className='-striped -highlight'
			/>
		</div>
	);
};

export default AreaGroupsTable;