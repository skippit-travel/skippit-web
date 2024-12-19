import { STATUSES } from 'utils';
import cloneDeep from 'lodash/cloneDeep';
import { Dispatch, SetStateAction } from 'react';
import CmsTable from 'components/cms/table/CmsTable';
import { SelectInput } from 'components/general/inputs';
import TableCellInput from 'components/cms/table/TableCellInput';
import { QualificationTypeOptions } from 'utils/vars/commons/QualificationType';
import styles from 'components/cms/QualificationsTable.module.css';

type Props = {
  qualifications: any[];
  addRow: (row: any) => void;
  onSave: () => void;
  setQualifications: Dispatch<SetStateAction<any[]>>
};

const QualificationsTable = ({ qualifications, addRow, onSave, setQualifications }: Props) => {
  const renderEditable = (cellInfo: any) => (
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
  const renderTypes = (cellInfo: any) => (
    <SelectInput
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
      className={styles.select}
    />
  );
  const renderStatuses = (cellInfo: any) => (
    <SelectInput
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
      className={styles.select}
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

export default QualificationsTable;
