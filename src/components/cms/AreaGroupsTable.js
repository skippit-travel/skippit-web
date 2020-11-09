import React, { useCallback } from 'react';
import PropTypes from 'prop-types';
import cloneDeep from 'lodash/cloneDeep';
import { STATUSES } from 'utils';
import ReactTable from 'react-table-6';
import { Button } from 'components/general/button';
import { SelectInput } from 'components/general/input';
import TableCellInput from 'components/cms/TableCellInput';
import 'react-table-6/react-table.css';

const AreaGroupsTable = ({ areaGroups, setAreaGroups, addRow, onSave }) => {
  const renderEditable = useCallback(cellInfo => (
    <TableCellInput
      cellInfo={cellInfo}
      onBlur={setAreaGroups}
    />
  ), [setAreaGroups]);

  const renderStatuses = useCallback(cellInfo => {
    return (
      <div>
        <SelectInput
          name="status"
          label="Status"
          valueProp="code"
          options={STATUSES}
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
      width: 50,
      style: { textAlign: 'center' },
    },
    {
      Header: 'Code',
      accessor: 'code',
      Cell: renderEditable,
    },
    {
      Header: 'Status',
      accessor: 'status',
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
        data={areaGroups}
        columns={columns}
        className="-striped -highlight"
      />
    </div>
  );
};

AreaGroupsTable.propTypes = {
  areaGroups: PropTypes.array.isRequired,
  setAreaGroups: PropTypes.func.isRequired,
  addRow: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};

export default AreaGroupsTable;
