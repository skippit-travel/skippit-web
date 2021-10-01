import PropTypes from 'prop-types';
import cloneDeep from 'lodash/cloneDeep';
import { STATUSES } from 'utils';
import CmsTable from 'components/cms/table/CmsTable';
import { SelectInput } from 'components/general/inputs';
import TableCellInput from 'components/cms/table/TableCellInput';
import styled from 'styled-components';

const SelectSC = styled(SelectInput)`
  .MuiOutlinedInput-input {
    padding: 2px 32px 2px 18px;
  }
`;

function doFilter(filter, row) {
  return row[filter.id].toLowerCase().includes(filter.value.toLowerCase());
}

const AreaGroupsTable = ({ areaGroups, addRow, onSave, setAreaGroups }) => {
  const renderEditable = cellInfo => (
    <TableCellInput
      cellInfo={cellInfo}
      onBlur={value => setAreaGroups(status => {
        const data = cloneDeep(status);
        data[cellInfo.index].edited = true;
        data[cellInfo.index][cellInfo.column.id] = value;
        return data;
      })}
    />
  );
  const renderStatuses = cellInfo => (
    <SelectSC
      name="status"
      valueProp="code"
      options={STATUSES}
      value={cellInfo.original.status}
      onChange={
        e => setAreaGroups(state => {
          const stateNew = cloneDeep(state);
          stateNew[cellInfo.index].edited = true;
          stateNew[cellInfo.index][cellInfo.column.id] = e.target.value;
          return stateNew;
        })
      }
    />
  );

  const columns = [
    {
      Header: 'ID',
      accessor: 'id',
      width: 50,
      style: { justifyContent: 'center' },
      filterMethod: (filter, row) => Number(row[filter.id]) === Number(filter.value),
    },
    {
      Header: 'Code',
      accessor: 'code',
      Cell: renderEditable,
      filterMethod: doFilter,
    },
    {
      Header: 'Status',
      accessor: 'status',
      Cell: renderStatuses,
      width: 150,
      style: { textAlign: 'center' },
      filterMethod: doFilter,
    },
  ];

  return (
    <CmsTable
      filterable
      data={areaGroups}
      columns={columns}
      className="-striped -highlight"
      actions={[
        { label: 'Add Row', onClick: addRow },
        { label: 'Save', onClick: onSave },
      ]}
    />
  );
};

AreaGroupsTable.propTypes = {
  areaGroups: PropTypes.array.isRequired,
  setAreaGroups: PropTypes.func.isRequired,
  addRow: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};

export default AreaGroupsTable;
