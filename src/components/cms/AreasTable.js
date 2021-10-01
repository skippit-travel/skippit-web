import PropTypes from 'prop-types';
import cloneDeep from 'lodash/cloneDeep';
import { STATUSES } from 'utils';
import CmsTable from 'components/cms/table/CmsTable';
import { CheckboxInput, SelectInput } from 'components/general/inputs';
import TableCellInput from 'components/cms/table/TableCellInput';
import styled from 'styled-components';

const SelectSC = styled(SelectInput)`
  .MuiOutlinedInput-input {
    padding: 2px 32px 2px 18px;
  }
`;

const CheckboxInputSC = styled(CheckboxInput)`
  .MuiOutlinedInput-input {
    padding: 2px 32px 2px 18px;
  }
`;

const AreasTable = ({ areas, areaGroups, addRow, onSave, setAreas }) => {
  const renderEditable = cellInfo => (
    <TableCellInput
      cellInfo={cellInfo}
      onBlur={value => setAreas(status => {
        const data = cloneDeep(status);
        data[cellInfo.index].edited = true;
        data[cellInfo.index][cellInfo.column.id] = value;
        return data;
      })}
    />
  );
  const renderAreaGroups = ({ original, index, column }) => (
    <SelectSC
      name="areaGroup"
      options={areaGroups}
      value={(original.areaGroup && original.areaGroup.id) || ''}
      onChange={
        e => setAreas(state => {
          const stateNew = cloneDeep(state);
          stateNew[index].edited = true;
          stateNew[index][column.id] = { id: e.target.value };
          return stateNew;
        })
      }
    />
  );
  const renderStatuses = cellInfo => (
    <SelectSC
      name="status"
      valueProp="code"
      options={STATUSES}
      value={cellInfo.original.status}
      onChange={
        e => setAreas(state => {
          const stateNew = cloneDeep(state);
          stateNew[cellInfo.index].edited = true;
          stateNew[cellInfo.index][cellInfo.column.id] = e.target.value;
          return stateNew;
        })
      }
    />
  );

  const renderIsPort = cellInfo => (
    <CheckboxInputSC
      name="isPort"
      value={cellInfo.original.isPort ?? false}
      checked={cellInfo.original.isPort ?? false}
      onChange={
        e => setAreas(state => {
          const stateNew = cloneDeep(state);
          stateNew[cellInfo.index].edited = true;
          stateNew[cellInfo.index][cellInfo.column.id] = !cellInfo.original.isPort;
          return stateNew;
        })
      }
    />
  );

  const columns = [
    {
      Header: 'ID',
      accessor: 'id',
      width: 70,
      style: { justifyContent: 'center' },
    },
    {
      Header: 'Code',
      accessor: 'code',
      width: 300,
      Cell: renderEditable,
    },
    {
      Header: 'Keywords',
      accessor: 'keywords',
      Cell: renderEditable,
    },
    {
      Header: 'Is Port',
      accessor: 'isPort',
      Cell: renderIsPort,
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
      Cell: renderStatuses,
      width: 150,
      style: { textAlign: 'center' },
    },
  ];

  return (
    <CmsTable
      data={areas}
      columns={columns}
      className="-striped -highlight"
      actions={[
        { label: 'Add Row', onClick: addRow },
        { label: 'Save', onClick: onSave },
      ]}
    />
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
