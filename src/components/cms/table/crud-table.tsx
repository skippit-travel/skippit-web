import useI18n from 'i18n/use-i18n';
import { GridColDef, GridRowId, GridValidRowModel } from '@mui/x-data-grid';
import DataTable from 'components/cms/table/data-table';
import { useNotification } from 'components/general/notification';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';

type Props<R extends GridValidRowModel> = {
  rows: R[];
  columns: GridColDef<R>[];
  emptyRow: GridValidRowModel;
  isChanged: (newRow: R, oldRow: R) => boolean;
  create: (row: Omit<R, 'id' | 'isNew'>) => Promise<R>;
  update: (row: R) => Promise<R>;
  remove: (id: GridRowId) => Promise<unknown>;
  onChange: () => Promise<unknown>;
};

const confirm = (message: string) => showConfirmationModal({ message }).then(
  () => true,
  () => false
);

const CrudTable = <R extends GridValidRowModel>({ rows, columns, emptyRow, isChanged, create, update, remove, onChange }: Props<R>) => {
  const { t } = useI18n();
  const { enqueueNotification } = useNotification();
  const notifyError = (key: string) => enqueueNotification(t(key), { variant: 'error' });

  const onDeleteRow = async (id: GridRowId) => {
    if (!(await confirm(t('CrudTable.delete.confirm')))) return;
    try {
      await remove(id);
    } catch {
      notifyError('CrudTable.delete.error');
      return;
    }
    await onChange();
  };

  const processRowUpdate = async (newRow: R, oldRow: R) => {
    if (!isChanged(newRow, oldRow) || !(await confirm(t('CrudTable.save.confirm')))) return oldRow;
    const { id, isNew, ...row } = newRow;
    const saved = isNew ? await create(row) : await update(newRow);
    await onChange();
    return saved;
  };

  return (
    <DataTable
      rows={rows}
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
