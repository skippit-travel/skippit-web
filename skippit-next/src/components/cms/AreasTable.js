import React, { useCallback } from 'react';
import PropTypes from 'prop-types';
import ReactTable from 'react-table-6';
import cloneDeep from 'lodash/cloneDeep';
import { STATUSES } from 'utils';
import { Button } from 'components/general/button';
import { SelectInput } from 'components/general/input';
import TableCellInput from 'components/cms/TableCellInput';
import 'react-table-6/react-table.css';

const AreasTable = ({ areas, areaGroups, addRow, onSave, setAreas }) => {
  const renderEditable = useCallback(cellInfo => (
    <TableCellInput
      cellInfo={cellInfo}
      onBlur={setAreas}
    />
  ), [setAreas]);

  const renderAreaGroups = useCallback(({ original, index, column }) => (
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
  ), [areaGroups, setAreas]);

  const renderStatuses = useCallback(cellInfo => (
    <div>
      <SelectInput
        name="status"
        label="Status"
        valueProp="code"
        options={STATUSES}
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
  ), [setAreas]);

  const columns = [
    {
      Header: 'ID',
      accessor: 'id',
      width: 70,
      style: { textAlign: 'center' },
    },
    {
      Header: 'Code',
      accessor: 'code',
      Cell: renderEditable,
    },
    {
      Header: 'Area Group',
      accessor: 'areaGroup',
      Cell: renderAreaGroups,
      width: 300,
      style: { textAlign: 'center' },
    },
    {
      Header: 'Status',
      accessor: 'status',
      // Cell: renderEditable,
      Cell: renderStatuses,
      width: 150,
      style: { textAlign: 'center' },
    },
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
        className="-striped -highlight"
      />
    </div>
  );
};

AreasTable.propTypes = {
  areas: PropTypes.array.isRequired,
  areaGroups: PropTypes.array.isRequired,
  addRow: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  setAreas: PropTypes.func.isRequired,
};

export default AreasTable;
