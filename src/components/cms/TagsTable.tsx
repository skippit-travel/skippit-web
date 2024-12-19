import { STATUSES } from 'utils';
import cloneDeep from 'lodash/cloneDeep';
import { Dispatch, SetStateAction } from 'react';
import CmsTable from 'components/cms/table/CmsTable';
import { SelectInput } from 'components/general/inputs';
import TableCellInput from 'components/cms/table/TableCellInput';
import styles from 'components/cms/TagsTable.module.css';

type Props = {
  tags: any[];
  addRow: (row: any) => void;
  onSave: (values: any[]) => void;
  setTags: Dispatch<SetStateAction<any[]>>;
};

const TagsTable = ({ tags, addRow, onSave, setTags }: Props) => {
  const renderEditable = (cellInfo: any) => (
    <TableCellInput
      cellInfo={cellInfo}
      onBlur={value => setTags(status => {
        const data = cloneDeep(status);
        data[cellInfo.index].edited = true;
        data[cellInfo.index][cellInfo.column.id] = value;
        return data;
      })}
    />
  );
  const renderStatuses = (cellInfo: any) => (
    <SelectInput
      name="status"
      valueProp="code"
      options={STATUSES}
      value={cellInfo.original.status}
      onChange={
        e => setTags(state => {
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
      Header: 'Status',
      accessor: 'status',
      Cell: renderStatuses,
      width: 150,
      style: { textAlign: 'center' },
    },
  ];

  return (
    <CmsTable
      data={tags}
      columns={columns}
      tableClassName="-striped -highlight"
      actions={[
        { label: 'Add Row', onClick: addRow },
        { label: 'Save', onClick: onSave },
      ]}
    />
  );
};

export default TagsTable;
