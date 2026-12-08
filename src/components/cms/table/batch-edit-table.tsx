import useSWR from 'swr';
import api from 'actions/api';
import useDraft from 'hooks/use-draft';
import DataTable from 'components/cms/table/data-table';
import { GridColDef, GridRowId, GridRowModel } from '@mui/x-data-grid';

type Row = GridRowModel & { id: GridRowId; isNew?: boolean; edited?: boolean };

type Props = {
  path: string;
  columns: GridColDef[];
  newRow: Record<string, unknown>;
};

const BatchEditTable = ({ path, columns, newRow }: Props) => {
  const { data = [], mutate } = useSWR<Row[]>(path);
  const [rows, setRows, resetDraft] = useDraft(data);

  const addRow = () => setRows(state => [{ ...newRow, id: crypto.randomUUID(), isNew: true, edited: true }, ...state]);

  const processRowUpdate = (row: GridRowModel) => {
    setRows(state => state.map(current => (current.id === row.id ? { ...current, ...row, edited: true } : current)));
    return row;
  };

  const save = async () => {
    const edited = rows
      .filter(row => row.edited)
      .map(({ edited, isNew, id, ...row }) => (isNew ? row : { id, ...row }));
    const res = await api.put<Row[]>(path, edited);
    await mutate(res.data, { revalidate: false });
    resetDraft();
  };

  return (
    <DataTable
      rows={rows}
      columns={columns}
      processRowUpdate={processRowUpdate}
      actions={[
        { label: 'Add Row', onClick: addRow },
        { label: 'Save', onClick: save },
      ]}
    />
  );
};

export default BatchEditTable;
