import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import Status from 'utils/vars/commons/status';
import LayoutCms from 'components/layout/cms/layout-cms';
import CrudTable from 'components/cms/table/crud-table';
import StatusField from 'components/cms/table/status-field';
import TextField from 'components/general/fields/text-field';
import { createColumns } from 'components/cms/table/data-table';

type Language = { id: number; code: string; description: string; iso: string; status: string };

const LanguagesPage = () => {
  const { t } = useI18n();
  const column = createColumns<Language>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('code', { header: t('admin.field.code') }),
    column.accessor('description', { header: t('admin.field.description') }),
    column.accessor('iso', { header: t('admin.field.iso') }),
    column.accessor('status', { header: t('admin.field.status') }),
  ]);
  return (
    <LayoutCms title={t('admin.nav.languages')}>
      <CrudTable
        path={paths.adminLanguages}
        columns={columns}
        emptyRow={{ status: Status.ACTIVE, code: '', iso: '', description: '' }}
        fields={(
          <>
            <TextField name="code" label={t('admin.field.code')} />
            <TextField name="description" label={t('admin.field.description')} />
            <TextField name="iso" label={t('admin.field.iso')} />
            <StatusField />
          </>
        )}
      />
    </LayoutCms>
  );
};

export default withAuth(LanguagesPage, [Permission.ADMIN]);
