import React, { useState, useEffect, useCallback } from 'react';
import ReactTable from 'react-table-6';
import cloneDeep from 'lodash/cloneDeep';
import withI18n from 'hoc/with-i18n';
import { CommonsUtils } from 'utils';
import { ajaxService, Backend } from 'actions';
import { Button } from 'components/general/button';
import { SelectInput } from 'components/general/input';
import TableCellInput from 'components/cms/TableCellInput';

import 'react-table-6/react-table.css';

const AreasTable = ({t}) => {
    const [areaGroups, setAreaGroups] = useState([]);
	const [areas, setAreas] = useState([]);

	useEffect(() => {
		ajaxService.get(Backend.COMMONS_AREA_GROUPS).then(res => setAreaGroups(res.map(ag => ({value:ag.id, label:t(ag.code)}))));
		ajaxService.get(Backend.AREAS).then(res => setAreas(res));
	}, [setAreaGroups, setAreas, t]);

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

	const renderAreaGroups = useCallback(({original, index, column}) => {
	    return (
	        <SelectInput
                name="areaGroup"
                label="Area Group"
                options={areaGroups}
                value={(original.areaGroup && original.areaGroup.id) || ''}
                onChange={
                    e => setAreas(state => {
                        const stateNew = cloneDeep(state);
                        stateNew[index][column.id] = { id: e.target.value };
                        return stateNew;
                    })
                }
                showLabel={false}
            />
        )
    }, [areaGroups, setAreas]);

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
			width:70,
			style:{textAlign:'center'}
		},
		{
			Header: 'Code',
			accessor: 'code',
			Cell: renderEditable
		},
        {
            Header: 'Area Group',
            accessor: 'areaGroup',
            Cell: renderAreaGroups,
            width:300,
            style:{textAlign:'center'}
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

export default withI18n(AreasTable);