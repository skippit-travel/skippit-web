import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import api from 'actions/api';
import { GridColDef, GridRowId, GridValidRowModel } from '@mui/x-data-grid';
import DataTable from 'components/cms/table/data-table';
import { useNotification } from 'components/general/notification';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';

type Body<R> = Omit<R, 'id' | 'isNew'>;

type Props<R extends GridValidRowModel> = {
  path: string;
  columns: GridColDef<R>[];
  emptyRow: GridValidRowModel;
  isChanged?: (newRow: R, oldRow: R) => boolean;
  toRow?: (row: R) => R;
  toBody?: (row: Body<R>) => unknown;
};

const confirm = (message: string) => showConfirmationModal({ message }).then(
  () => true,
  () => false
);

const changedAsJson = <R,>(newRow: R, oldRow: R) => JSON.stringify(newRow) !== JSON.stringify(oldRow);

const CrudTable = <R extends GridValidRowModel>({
  path,
  columns,
  emptyRow,
  isChanged = changedAsJson,
  toRow = row => row,
  toBody = row => row,
}: Props<R>) => {
  const { t } = useI18n();
  const { enqueueNotification } = useNotification();
  const { data = [], mutate } = useSWR<R[]>(path);
  const notifyError = (key: string) => enqueueNotification(t(key), { variant: 'error' });

  const onDeleteRow = async (id: GridRowId) => {
    if (!(await confirm(t('CrudTable.delete.confirm')))) return;
    try {
      await api.del(`${path}/${id}`);
    } catch {
      notifyError('CrudTable.delete.error');
      return;
    }
    await mutate();
  };

  const processRowUpdate = async (newRow: R, oldRow: R) => {
    if (!isChanged(newRow, oldRow) || !(await confirm(t('CrudTable.save.confirm')))) return oldRow;
    const { id, isNew, ...row } = newRow;
    const res = isNew ? await api.post<R>(path, toBody(row)) : await api.put<R>(`${path}/${id}`, toBody(row));
    await mutate();
    return toRow(res.data);
  };

  return (
    <DataTable
      rows={data.map(toRow)}
      columns={columns}
      processRowUpdate={processRowUpdate}
      onProcessRowUpdateError={() => notifyError('CrudTable.save.error')}
      editMode="row"
      onDeleteRow={onDeleteRow}
      emptyRow={emptyRow}
      initialState={{ sorting: { sortModel: [{ field: 'id', sort: 'asc' }] } }}
      showActionsColumn
    />
  );
};

export default CrudTable;
