import React, { useState, useEffect, useCallback } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import ReactTable from 'react-table-6';
import { CommonsUtils } from 'utils';
import { ajaxService, Backend } from 'actions';
import { Button } from 'components/general/button';
import { SelectInput } from 'components/general/input';
import TableCellInput from 'components/cms/TableCellInput';

import 'react-table-6/react-table.css';

const AreaGroupsTable = () => {
	const [areaGroups, setAreaGroups] = useState([]);

	useEffect(() => {
		async function getData() {
			const res = await ajaxService.get(Backend.AREA_GROUPS);
			setAreaGroups(res);
		}
		getData();
	}, []);

	const addRow = useCallback(() => setAreaGroups(state => [{status:'ACTIVE'}, ...state]), [setAreaGroups]);
	const onSave = useCallback(() => {
		ajaxService.put(Backend.AREA_GROUPS, areaGroups)
	}, [areaGroups]);

	const renderEditable = useCallback(cellInfo => {
		return (
			<TableCellInput
				cellInfo={cellInfo}
				data={areaGroups}
				setData={setAreaGroups} />
		);
	}, [areaGroups, setAreaGroups]);

	const renderStatuses = useCallback(cellInfo => {
		return (
			<div>
				<SelectInput
					name="status"
					label="Status"
					valueProp="code"
					options={CommonsUtils.Statuses}
					value={cellInfo.original.status}
					onChange={
						e => setAreaGroups(state => {
							const stateNew = cloneDeep(state);
							stateNew[cellInfo.index][cellInfo.column.id] = e.target.value;
							return stateNew;
						})
					}
					showLabel={false}
				/>
			</div>
		);
	}, [setAreaGroups]);

	const columns = [
		{
			Header: 'ID',
			accessor: 'id',
			width:50,
			style:{textAlign:'center'}
		},
		{
			Header: 'Code',
			accessor: 'code',
			Cell: renderEditable
		},
		{
			Header: 'Status',
			accessor: 'status',
			Cell: renderStatuses,
			width:150,
			style:{textAlign:'center'}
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