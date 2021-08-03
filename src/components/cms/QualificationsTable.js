import PropTypes from 'prop-types';
import { STATUSES } from 'utils';
import { QualificationTypeOptions } from 'utils/vars/commons/QualificationType';
import cloneDeep from 'lodash/cloneDeep';
import CmsTable from 'components/cms/table/CmsTable';
import { SelectInput } from 'components/general/inputs';
import TableCellInput from 'components/cms/table/TableCellInput';
import styled from 'styled-components';

const SelectSC = styled(SelectInput)`
  .MuiOutlinedInput-input {
    padding: 2px 32px 2px 18px;
  }
`;

const QualificationsTable = ({ qualifications, addRow, onSave, setQualifications }) => {
  const renderEditable = cellInfo => (
    <TableCellInput
      cellInfo={cellInfo}
      onBlur={value => setQualifications(status => {
        const data = cloneDeep(status);
        data[cellInfo.index].edited = true;
        data[cellInfo.index][cellInfo.column.id] = value;
        return data;
      })}
    />
  );
  const renderTypes = cellInfo => (
    <SelectSC
      id={cellInfo.index.toString()}
      name="status"
      options={QualificationTypeOptions}
      value={cellInfo.original.type}
      onChange={
        e => setQualifications(state => {
          const stateNew = cloneDeep(state);
          stateNew[cellInfo.index].edited = true;
          stateNew[cellInfo.index][cellInfo.column.id] = e.target.value;
          return stateNew;
        })
      }
    />
  );
  const renderStatuses = cellInfo => (
    <SelectSC
      id={cellInfo.index.toString()}
      name="status"
      valueProp="code"
      options={STATUSES}
      value={cellInfo.original.status}
      onChange={
        e => setQualifications(state => {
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
      Header: 'Title',
      accessor: 'title',
      Cell: renderEditable,
    },
    {
      Header: 'Country',
      accessor: 'country',
      Cell: renderEditable,
      width: 150,
    },
    {
      Header: 'Type',
      accessor: 'type',
      Cell: renderTypes,
      width: 150,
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
      data={qualifications}
      columns={columns}
      tableClassName="-striped -highlight"
      actions={[
        { label: 'Add Row', onClick: addRow },
        { label: 'Save', onClick: onSave },
      ]}
    />
  );
};

QualificationsTable.propTypes = {
  qualifications: PropTypes.array.isRequired,
  addRow: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  setQualifications: PropTypes.func.isRequired,
};

export default QualificationsTable;
