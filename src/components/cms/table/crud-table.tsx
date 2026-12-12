import { ReactNode, useState } from 'react';
import useSWR from 'swr';
import { Form, Formik } from 'formik';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import api from 'actions/api';
import DataTable, { type Columns, createColumns } from 'components/cms/table/data-table';
import Modal, { ModalActions } from 'components/layout/modal/modal';
import { useNotification } from 'components/general/notification';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import { iconButtonClass, primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';

type Draft<R> = Partial<Omit<R, 'id'>>;

type Props<R extends { id: number }> = {
  path: string;
  columns: Columns<R>;
  emptyRow: Draft<R>;
  fields: ReactNode;
  toBody?: (row: Draft<R>) => unknown;
  saveWarning?: (next: Draft<R>, previous: Draft<R>) => string | undefined;
  saveRefusal?: (next: Draft<R>, previous: Draft<R>) => string | undefined;
};

const NO_ROWS: never[] = [];

const confirm = (message: string) => showConfirmationModal({ message }).then(
  () => true,
  () => false
);

const CrudTable = <R extends { id: number }>({ path, columns, emptyRow, fields, toBody = row => row, saveWarning, saveRefusal }: Props<R>) => {
  const { t } = useI18n();
  const { enqueueNotification } = useNotification();
  const { data = NO_ROWS, mutate } = useSWR<R[]>(path);
  const [editing, setEditing] = useState<{ id?: number; values: Draft<R> } | null>(null);
  const notifyError = (key: string) => enqueueNotification(t(key), { variant: 'error' });

  const onDelete = async (id: number) => {
    if (!(await confirm(t('CrudTable.delete.confirm')))) return;
    try {
      await api.del(`${path}/${id}`);
    } catch {
      notifyError('CrudTable.delete.error');
      return;
    }
    await mutate();
  };

  const onSubmit = async (values: Draft<R>) => {
    const refusal = editing?.id ? saveRefusal?.(values, editing.values) : undefined;
    if (refusal) {
      enqueueNotification(refusal, { variant: 'error' });
      return;
    }
    const warning = editing?.id ? saveWarning?.(values, editing.values) : undefined;
    if (warning && !(await confirm(warning))) return;
    try {
      if (editing?.id) await api.put(`${path}/${editing.id}`, toBody(values));
      else await api.post(path, toBody(values));
    } catch {
      notifyError('CrudTable.save.error');
      return;
    }
    await mutate();
    setEditing(null);
  };

  const column = createColumns<R>();
  const allColumns = column.columns([
    ...columns,
    column.display({
      id: 'actions',
      header: () => <span className="sr-only">{t('CrudTable.actions')}</span>,
      cell: ({ row }) => {
        const { id, ...values } = row.original;
        return (
          <div className="flex justify-end gap-1">
            <button
              type="button"
              onClick={() => setEditing({ id, values })}
              aria-label={t('CrudTable.edit')}
              className={`${iconButtonClass} text-muted hover:bg-tint hover:text-ink`}
            >
              <Pencil className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => onDelete(id)}
              aria-label={t('CrudTable.delete')}
              className={`${iconButtonClass} text-muted hover:bg-danger-tint hover:text-danger`}
            >
              <Trash2 className="size-4" aria-hidden />
            </button>
          </div>
        );
      },
    }),
  ]);

  return (
    <>
      <DataTable
        rows={data}
        columns={allColumns}
        toolbar={(
          <button type="button" onClick={() => setEditing({ values: emptyRow })} className={primaryButtonClass}>
            <Plus className="size-4" aria-hidden />
            {t('CrudTable.add')}
          </button>
        )}
      />
      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={t(editing?.id ? 'CrudTable.edit.title' : 'CrudTable.add.title')}>
        {editing && (
          <Formik initialValues={editing.values} onSubmit={onSubmit}>
            {({ isSubmitting }) => (
              <Form noValidate className="flex flex-col gap-4">
                {fields}
                <ModalActions>
                  <button type="button" onClick={() => setEditing(null)} className={secondaryButtonClass}>{t('ConfirmModal.cancel')}</button>
                  <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>{t('CrudTable.save')}</button>
                </ModalActions>
              </Form>
            )}
          </Formik>
        )}
      </Modal>
    </>
  );
};

export default CrudTable;
