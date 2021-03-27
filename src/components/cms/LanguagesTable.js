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

const LanguagesTable = ({ languages, addRow, onSave, setLanguages }) => {
  const renderEditable = cellInfo => (
    <TableCellInput
      cellInfo={cellInfo}
      onBlur={value => setLanguages(status => {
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
        e => setLanguages(state => {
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
      width: 70,
      style: { justifyContent: 'center' },
    },
    {
      Header: 'Code',
      accessor: 'code',
      Cell: renderEditable,
    },
    {
      Header: 'Description',
      accessor: 'description',
      Cell: renderEditable,
    },
    {
      Header: 'ISO',
      accessor: 'iso',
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
    <CmsTable
      data={languages}
      columns={columns}
      className="-striped -highlight"
      actions={[
        { label: 'Add Row', onClick: addRow },
        { label: 'Save', onClick: onSave },
      ]}
    />
  );
};

LanguagesTable.propTypes = {
  languages: PropTypes.array.isRequired,
  addRow: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  setLanguages: PropTypes.func.isRequired,
};

export default LanguagesTable;
