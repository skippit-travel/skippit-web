import { STATUSES } from 'utils';
import cloneDeep from 'lodash/cloneDeep';
import { Dispatch, SetStateAction } from 'react';
import CmsTable from 'components/cms/table/CmsTable';
import { SelectInput } from 'components/general/inputs';
import TableCellInput from 'components/cms/table/TableCellInput';
import { LanguageTableRowDef } from 'utils/shapes/commons/LanguageDef';
import styles from 'components/cms/LanguagesTable.module.css';

type Props = {
  languages: LanguageTableRowDef[];
  addRow: (row: any) => void;
  onSave: (language: any[]) => void;
  setLanguages: Dispatch<SetStateAction<LanguageTableRowDef[]>>;
};

const LanguagesTable = ({ languages, addRow, onSave, setLanguages }: Props) => {
  const renderEditable = (cellInfo: any) => (
    <TableCellInput
      cellInfo={cellInfo}
      onBlur={(value: any) => setLanguages((state: any) => {
        const data = cloneDeep(state);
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
      onChange={e => setLanguages((state: any) => {
        const stateNew = cloneDeep(state);
        stateNew[cellInfo.index].edited = true;
        stateNew[cellInfo.index][cellInfo.column.id] = e.target.value;
        return stateNew;
      })}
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
      tableClassName="-striped -highlight"
      actions={[
        { label: 'Add Row', onClick: addRow },
        { label: 'Save', onClick: onSave },
      ]}
    />
  );
};

export default LanguagesTable;
