import React, { useState, useEffect, useCallback } from 'react';
import ReactTable from 'react-table';
import cloneDeep from 'lodash/cloneDeep';
import { CommonsUtils } from 'utils';
import { ajaxService, Backend } from 'actions';
import { Button } from 'components/general/button';
import { SelectInput } from 'components/general/input';
import TableCellInput from './TableCellInput';

import 'react-table/react-table.css';

const AreasTable = () => {
	const [areas, setAreas] = useState([]);

	useEffect(() => {
		async function getData() {
			const res = await ajaxService.get(Backend.AREAS);
			setAreas(res);
		}
		getData();
	}, []);

	const addRow = useCallback(() => setAreas(state => [{status:'ACTIVE'}, ...state]), [setAreas]);
	const onSave = useCallback(() => {
		ajaxService.put(Backend.AREAS, areas)
	}, [areas]);

	const renderEditable = useCallback(cellInfo => {
		return (
			<TableCellInput
				cellInfo={cellInfo}
				data={areas}
				setData={setAreas} />
		);
	}, [areas, setAreas]);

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
						e => setAreas(state => {
							const stateNew = cloneDeep(state);
							stateNew[cellInfo.index][cellInfo.column.id] = e.target.value;
							return stateNew;
						})
					}
					showLabel={false}
				/>
			</div>
		);
	}, [setAreas]);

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
			// Cell: renderEditable,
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
				data={areas}
				columns={columns}
				className='-striped -highlight'
			/>
		</div>
	);
};

export default AreasTable;